"""NetworkX entity link analysis, mule-ring detection, and damped risk propagation (R3)."""

from __future__ import annotations

from collections import defaultdict
from typing import Any, Optional

import networkx as nx
from pydantic import BaseModel, ConfigDict, Field

from app.contracts.schemas import (
    DetectorCategory,
    DetectorMode,
    GraphEdge,
    GraphNode,
    GraphResponse,
    SignalResult,
    utc_now,
)
from app.db.repository import Repository

ENTITY_WEIGHTS = {
    "face_cluster": 1.0,
    "doc_template": 0.9,
    "device": 0.85,
    "phone": 0.8,
    "ip": 0.6,
    "ip_subnet": 0.35,
}


class LinkAnalysisResult(BaseModel):
    """Structured link analysis & ring detection output for a single case/session."""

    model_config = ConfigDict(extra="forbid")

    case_id: str
    cluster_id: Optional[str] = None
    ring_cluster_size: int = Field(default=1, ge=0)
    shared_entity_count: int = Field(default=0, ge=0)
    linked_case_ids: list[str] = Field(default_factory=list)
    graph_risk_score: float = Field(default=0.0, ge=0.0, le=1.0)
    propagated_neighbor_risk: float = Field(default=0.0, ge=0.0, le=1.0)
    suspicious: bool = False
    shared_entities: dict[str, list[str]] = Field(default_factory=dict)
    reasons: list[str] = Field(default_factory=list)

    def to_signal_result(self, latency_ms: float = 0.0) -> SignalResult:
        return SignalResult(
            detector_name="graph_link_analysis_v1",
            category=DetectorCategory.DEVICE_NETWORK,
            score=self.graph_risk_score,
            confidence=0.90 if self.suspicious else 0.78,
            reasons=self.reasons or ["No suspicious multi-entity linkage detected"],
            details=self.model_dump(exclude={"reasons"}),
            detector_mode=DetectorMode.HEURISTIC_ONLY,
            latency_ms=latency_ms,
        )


class LinkAnalyzer:
    """Builds entity-application graphs, detects mule rings, and propagates risk."""

    def __init__(self, repo: Repository) -> None:
        self.repo = repo

    def _load_graph_state(
        self,
        extra_record: Optional[dict[str, Any]] = None,
    ) -> tuple[
        nx.Graph,
        nx.Graph,
        dict[str, dict[str, Any]],
        dict[str, dict[str, Any]],
    ]:
        """Load applications & graph overrides from SQLite and build G_full + G_cases."""
        with self.repo.db.connection() as conn:
            app_rows = conn.execute("SELECT * FROM applications ORDER BY created_at ASC").fetchall()
            ent_rows = conn.execute(
                "SELECT node_id, base_risk, propagated_risk, risk_override, clamped_label, cluster_id, suspicious "
                "FROM graph_entities WHERE node_type = 'case'"
            ).fetchall()
            fb_rows = conn.execute(
                "SELECT case_id, action, ground_truth_label FROM feedback_events ORDER BY created_at ASC"
            ).fetchall()

        app_map: dict[str, dict[str, Any]] = {r["case_id"]: dict(r) for r in app_rows}
        if extra_record is not None:
            app_map[extra_record["case_id"]] = dict(extra_record)

        ent_map: dict[str, dict[str, Any]] = {r["node_id"]: dict(r) for r in ent_rows}

        # Determine clamped labels strictly from explicit overrides / analyst feedback
        clamped_map: dict[str, int] = {}
        for cid, info in ent_map.items():
            if info.get("clamped_label") in (0, 1):
                clamped_map[cid] = int(info["clamped_label"])
        for fb in fb_rows:
            cid = fb["case_id"]
            if fb["ground_truth_label"] in (0, 1):
                clamped_map[cid] = int(fb["ground_truth_label"])
            elif fb["action"] == "reject":
                clamped_map[cid] = 1
            elif fb["action"] == "approve":
                clamped_map[cid] = 0

        G_full = nx.Graph()
        G_cases = nx.Graph()

        buckets: dict[tuple[str, str], list[str]] = defaultdict(list)
        for cid, rec in app_map.items():
            G_cases.add_node(cid)
            G_full.add_node(cid, node_type="case")

            entity_attrs = [
                ("device", rec["device_hash"]),
                ("ip", rec["ip_address"]),
                ("phone", rec["phone_hash"]),
                ("face_cluster", rec["face_cluster_id"]),
                ("doc_template", rec["doc_template_hash"]),
            ]
            for etype, eval_str in entity_attrs:
                if not eval_str:
                    continue
                ent_node_id = f"{etype if etype != 'face_cluster' else 'face'}:{eval_str}"
                if etype == "doc_template":
                    ent_node_id = f"doc:{eval_str}"
                G_full.add_node(ent_node_id, node_type=etype, label=eval_str)
                G_full.add_edge(cid, ent_node_id, edge_type=etype, weight=ENTITY_WEIGHTS[etype])
                buckets[(etype, eval_str)].append(cid)

            if rec.get("ip_subnet"):
                buckets[("ip_subnet", rec["ip_subnet"])].append(cid)

        # Build weighted case-projection graph G_cases
        for (etype, eval_str), case_ids in buckets.items():
            if len(case_ids) < 2:
                continue
            # Only add /24 subnet edge when >= 3 cases share the subnet to avoid residential noise
            if etype == "ip_subnet" and len(case_ids) < 3:
                continue
            w = ENTITY_WEIGHTS[etype]
            for i in range(len(case_ids)):
                for j in range(i + 1, len(case_ids)):
                    u, v = case_ids[i], case_ids[j]
                    if G_cases.has_edge(u, v):
                        G_cases[u][v]["weight"] += w
                        G_cases[u][v]["shared_types"].add(etype)
                    else:
                        G_cases.add_edge(u, v, weight=w, shared_types={etype})

        state_meta = {
            "clamped_map": clamped_map,
            "ent_map": ent_map,
        }
        return G_full, G_cases, app_map, state_meta

    @staticmethod
    def _detect_communities(
        G_cases: nx.Graph,
        clamped_map: dict[str, int],
    ) -> tuple[dict[str, str], dict[str, dict[str, Any]]]:
        """Detect suspicious clusters via connected components + deterministic Louvain."""
        case_to_cluster: dict[str, str] = {}
        clusters: dict[str, dict[str, Any]] = {}

        raw_communities: list[tuple[list[str], float]] = []
        for comp in nx.connected_components(G_cases):
            if len(comp) < 2:
                continue
            subg = G_cases.subgraph(comp)
            if len(comp) >= 3:
                comms = nx.algorithms.community.louvain_communities(
                    subg, weight="weight", seed=42
                )
            else:
                comms = [set(comp)]

            for comm in comms:
                members = sorted(comm)
                if len(members) < 2:
                    continue
                sub_comm = G_cases.subgraph(members)
                shared_types: set[str] = set()
                max_edge_w = 0.0
                for _, _, edata in sub_comm.edges(data=True):
                    shared_types.update(edata.get("shared_types", set()))
                    max_edge_w = max(max_edge_w, float(edata.get("weight", 0.0)))

                has_clamped_fraud = any(clamped_map.get(m) == 1 for m in members)
                # Size >= 3 OR multi-entity overlap / confirmed fraud makes it a suspicious ring
                is_suspicious = (
                    len(members) >= 3
                    or len(shared_types) >= 2
                    or max_edge_w >= 1.4
                    or has_clamped_fraud
                )
                if is_suspicious:
                    avg_w = (
                        sum(float(d.get("weight", 0.0)) for _, _, d in sub_comm.edges(data=True))
                        / max(1, sub_comm.number_of_edges())
                    )
                    raw_communities.append((members, avg_w))

        # Sort deterministically by smallest member ID
        raw_communities.sort(key=lambda item: item[0][0])
        for idx, (members, avg_w) in enumerate(raw_communities, start=1):
            cid = f"cluster_{idx:03d}"
            for m in members:
                case_to_cluster[m] = cid
            sub_comm = G_cases.subgraph(members)
            shared_types = sorted({
                t
                for _, _, ed in sub_comm.edges(data=True)
                for t in ed.get("shared_types", set())
            })
            clusters[cid] = {
                "cluster_id": cid,
                "size": len(members),
                "case_ids": members,
                "shared_entity_types": shared_types,
                "avg_edge_weight": round(avg_w, 3),
                "suspicious": True,
            }

        return case_to_cluster, clusters

    def compute_propagated_risk(
        self,
        *,
        alpha: float = 0.5,
        iterations: int = 3,
        persist: bool = True,
        extra_record: Optional[dict[str, Any]] = None,
    ) -> tuple[dict[str, float], dict[str, str], dict[str, dict[str, Any]]]:
        """Run 3-iteration damped neighbor-risk propagation (alpha=0.5)."""
        G_full, G_cases, app_map, state_meta = self._load_graph_state(extra_record=extra_record)
        clamped_map: dict[str, int] = state_meta["clamped_map"]
        case_to_cluster, clusters = self._detect_communities(G_cases, clamped_map)

        # Compute structural base risk per case
        base_risk: dict[str, float] = {}
        risks: dict[str, float] = {}

        for cid in G_cases.nodes():
            if cid in clamped_map:
                val = 1.0 if clamped_map[cid] == 1 else 0.0
                base_risk[cid] = val
                risks[cid] = val
                continue

            cluster_id = case_to_cluster.get(cid)
            degree = G_cases.degree(cid)
            if cluster_id is not None:
                csize = clusters[cluster_id]["size"]
                r0 = min(0.55, 0.24 + 0.025 * csize + 0.02 * min(degree, 5))
            elif degree >= 1:
                r0 = 0.14
            else:
                r0 = 0.06
            base_risk[cid] = round(r0, 4)
            risks[cid] = round(r0, 4)

        # Damped propagation iterations
        for _ in range(iterations):
            next_risks: dict[str, float] = {}
            for cid in G_cases.nodes():
                if cid in clamped_map:
                    next_risks[cid] = 1.0 if clamped_map[cid] == 1 else 0.0
                    continue

                neighbors = list(G_cases.neighbors(cid))
                if not neighbors:
                    next_risks[cid] = base_risk[cid]
                    continue

                w_sum = 0.0
                wr_sum = 0.0
                for nb in neighbors:
                    edge_w = float(G_cases[cid][nb].get("weight", 1.0))
                    # Analyst-verified clamped nodes carry 2.0x confidence weight
                    conf_mult = 2.0 if nb in clamped_map else 1.0
                    eff_w = edge_w * conf_mult
                    w_sum += eff_w
                    wr_sum += eff_w * risks[nb]

                neighbor_mean = wr_sum / w_sum if w_sum > 0 else base_risk[cid]
                updated = (1.0 - alpha) * base_risk[cid] + alpha * neighbor_mean
                next_risks[cid] = round(min(1.0, max(0.0, updated)), 4)
            risks = next_risks

        if persist:
            now_iso = utc_now().isoformat()
            with self.repo.db.connection() as conn:
                for cid, prop_r in risks.items():
                    if extra_record and cid == extra_record["case_id"]:
                        continue
                    clust = case_to_cluster.get(cid)
                    is_susp = 1 if clust is not None else 0
                    clamped = clamped_map.get(cid)
                    conn.execute(
                        """
                        UPDATE graph_entities
                        SET base_risk = ?,
                            propagated_risk = ?,
                            risk_override = ?,
                            clamped_label = COALESCE(?, clamped_label),
                            cluster_id = ?,
                            suspicious = ?,
                            updated_at = ?
                        WHERE node_id = ?
                        """,
                        (base_risk[cid], prop_r, prop_r, clamped, clust, is_susp, now_iso, cid),
                    )
                    conn.execute(
                        "UPDATE applications SET node_risk_override = ? WHERE case_id = ?",
                        (prop_r, cid),
                    )
                    linked = sorted(G_cases.neighbors(cid))
                    conn.execute(
                        "UPDATE cases SET linked_case_ids_json = ?, cluster_id = COALESCE(?, cluster_id) WHERE case_id = ?",
                        (self._json_dumps(linked), clust, cid),
                    )

        return risks, case_to_cluster, clusters

    @staticmethod
    def _json_dumps(obj: Any) -> str:
        import json
        return json.dumps(obj)

    def analyze_case(
        self,
        case_id: str,
        *,
        extra_record: Optional[dict[str, Any]] = None,
        persist: bool = False,
    ) -> LinkAnalysisResult:
        """Compute full link analysis & propagated neighbor risk for a case."""
        G_full, G_cases, app_map, state_meta = self._load_graph_state(extra_record=extra_record)
        if case_id not in G_cases:
            return LinkAnalysisResult(case_id=case_id)

        risks, case_to_cluster, clusters = self.compute_propagated_risk(
            persist=persist,
            extra_record=extra_record,
        )
        neighbors = sorted(G_cases.neighbors(case_id))
        cluster_id = case_to_cluster.get(case_id)
        cluster_size = clusters[cluster_id]["size"] if cluster_id else (len(neighbors) + 1 if neighbors else 1)

        # Count distinct shared entity nodes connected to >= 2 cases
        shared_entities: dict[str, list[str]] = defaultdict(list)
        shared_count = 0
        for ent_node in G_full.neighbors(case_id):
            if G_full.degree(ent_node) >= 2:
                shared_count += 1
                etype = G_full.nodes[ent_node].get("node_type", "entity")
                elabel = G_full.nodes[ent_node].get("label", ent_node)
                shared_entities[etype].append(elabel)

        prop_risk = risks.get(case_id, 0.0)
        suspicious = cluster_id is not None

        # Structural graph risk combines cluster density, shared entities, and propagated risk
        if suspicious:
            struct_score = min(1.0, 0.35 + 0.06 * min(cluster_size, 8) + 0.07 * min(shared_count, 5))
            graph_score = round(min(1.0, max(prop_risk, 0.5 * struct_score + 0.5 * prop_risk)), 4)
        elif neighbors:
            graph_score = round(min(1.0, 0.12 + 0.05 * min(shared_count, 3) + 0.3 * prop_risk), 4)
        else:
            graph_score = round(min(1.0, prop_risk * 0.5), 4)

        reasons: list[str] = []
        if suspicious and cluster_id:
            reasons.append(
                f"Member of suspicious mule-ring {cluster_id} (size={cluster_size}, shared_entities={shared_count})"
            )
        elif neighbors:
            reasons.append(
                f"Shares {shared_count} entity link(s) with {len(neighbors)} prior application(s) (non-ring)"
            )
        if shared_entities:
            summary_parts = [f"{k}: {len(v)}" for k, v in sorted(shared_entities.items())]
            reasons.append("Shared graph entities -> " + ", ".join(summary_parts))
        if prop_risk >= 0.45:
            reasons.append(f"Elevated propagated neighbor risk ({prop_risk:.2f})")

        return LinkAnalysisResult(
            case_id=case_id,
            cluster_id=cluster_id,
            ring_cluster_size=cluster_size,
            shared_entity_count=shared_count,
            linked_case_ids=neighbors,
            graph_risk_score=graph_score,
            propagated_neighbor_risk=prop_risk,
            suspicious=suspicious,
            shared_entities=dict(shared_entities),
            reasons=reasons,
        )

    def apply_feedback_propagation(self, case_id: str, label: int) -> list[str]:
        """Clamp feedback node label (1=fraud, 0=genuine), propagate across ring, and persist."""
        if label not in (0, 1):
            raise ValueError("label must be 0 or 1")
        clamped_val = 1.0 if label == 1 else 0.0
        self.repo.set_node_risk_override(
            node_id=case_id,
            propagated_risk=clamped_val,
            clamped_label=label,
        )
        risks, case_to_cluster, _ = self.compute_propagated_risk(
            alpha=0.5, iterations=3, persist=True
        )
        _, G_cases, _, _ = self._load_graph_state()
        if case_id not in G_cases:
            return []
        linked = sorted(G_cases.neighbors(case_id))
        # Also include all members of same cluster
        cid = case_to_cluster.get(case_id)
        if cid:
            cluster_peers = {k for k, v in case_to_cluster.items() if v == cid and k != case_id}
            linked = sorted(set(linked) | cluster_peers)

        # Update linked cases' persisted decision p_fraud / action only via learning/repo if desired;
        # here graph_entities & applications.node_risk_override are updated by compute_propagated_risk.
        return linked

    def build_graph_response(
        self,
        *,
        cluster_id: Optional[str] = None,
        suspicious_only: bool = False,
        limit_cases: int = 120,
    ) -> GraphResponse:
        """Export interactive GraphResponse matching app/contracts/schemas.py."""
        G_full, G_cases, app_map, state_meta = self._load_graph_state()
        risks, case_to_cluster, clusters = self.compute_propagated_risk(persist=False)

        all_case_ids = list(app_map.keys())
        # Filter by cluster_id or suspicious_only
        selected_cases: list[str] = []
        for cid in all_case_ids:
            c_cluster = case_to_cluster.get(cid)
            is_susp = c_cluster is not None
            if cluster_id is not None and c_cluster != cluster_id:
                continue
            if suspicious_only and not is_susp:
                continue
            selected_cases.append(cid)

        # Prioritize suspicious cases & recent cases when slicing to limit_cases
        selected_cases.sort(
            key=lambda c: (
                0 if case_to_cluster.get(c) is not None else 1,
                -risks.get(c, 0.0),
                app_map[c].get("created_at", ""),
            )
        )
        if limit_cases > 0:
            selected_cases = selected_cases[:limit_cases]
        selected_set = set(selected_cases)

        nodes: list[GraphNode] = []
        edges: list[GraphEdge] = []
        included_entities: set[str] = set()

        for cid in selected_cases:
            rec = app_map[cid]
            c_cluster = case_to_cluster.get(cid)
            is_susp = c_cluster is not None
            nodes.append(
                GraphNode(
                    node_id=cid,
                    node_type="case",
                    label=f"{cid} ({rec.get('applicant_name_masked', '')})",
                    risk_score=round(float(risks.get(cid, 0.0)), 4),
                    cluster_id=c_cluster,
                    suspicious=is_susp,
                    metadata={
                        "product_type": rec.get("product_type"),
                        "created_at": rec.get("created_at"),
                        "region": rec.get("region"),
                        "planted_ring_id": rec.get("planted_ring_id"),
                        "clamped_label": state_meta["clamped_map"].get(cid),
                    },
                )
            )

            for ent_node in G_full.neighbors(cid):
                included_entities.add(ent_node)
                edata = G_full[cid][ent_node]
                etype = edata.get("edge_type", "linked")
                edges.append(
                    GraphEdge(
                        source=cid,
                        target=ent_node,
                        edge_type=f"USED_{etype.upper()}" if etype != "face_cluster" else "MATCHED_FACE",
                        weight=float(edata.get("weight", 1.0)),
                        metadata={"entity_type": etype},
                    )
                )

        for ent_node in sorted(included_entities):
            ndata = G_full.nodes[ent_node]
            etype = ndata.get("node_type", "device")
            # Entity risk = max risk among connected selected cases
            connected_cases = [c for c in G_full.neighbors(ent_node) if c in selected_set]
            ent_risk = max((risks.get(c, 0.0) for c in connected_cases), default=0.0)
            ent_clusters = {case_to_cluster.get(c) for c in connected_cases if case_to_cluster.get(c)}
            ent_cluster = sorted(ent_clusters)[0] if len(ent_clusters) == 1 else (sorted(ent_clusters)[0] if ent_clusters else None)
            nodes.append(
                GraphNode(
                    node_id=ent_node,
                    node_type=etype,  # matches Literal["case","device","ip","phone","face_cluster","doc_template"]
                    label=str(ndata.get("label", ent_node)),
                    risk_score=round(float(ent_risk), 4),
                    cluster_id=ent_cluster,
                    suspicious=ent_cluster is not None or len(connected_cases) >= 3,
                    metadata={"degree": int(G_full.degree(ent_node))},
                )
            )

        suspicious_clusters = []
        for cid_key, cinfo in clusters.items():
            if cluster_id is not None and cid_key != cluster_id:
                continue
            cluster_risk = max((risks.get(m, 0.0) for m in cinfo["case_ids"]), default=0.0)
            suspicious_clusters.append({
                **cinfo,
                "max_risk_score": round(float(cluster_risk), 4),
            })

        return GraphResponse(
            nodes=nodes,
            edges=edges,
            suspicious_clusters=suspicious_clusters,
            total_cases=len(selected_cases),
            total_clusters=len(suspicious_clusters),
        )

    def inspect_node(self, node_id: str) -> Optional[dict[str, Any]]:
        """Return detailed node, neighbors, linked cases, and cluster summary."""
        G_full, G_cases, app_map, state_meta = self._load_graph_state()
        if node_id not in G_full:
            return None
        risks, case_to_cluster, clusters = self.compute_propagated_risk(persist=False)

        if node_id in app_map:
            rec = app_map[node_id]
            cid = case_to_cluster.get(node_id)
            linked = sorted(G_cases.neighbors(node_id)) if node_id in G_cases else []
            neighbors = [
                {
                    "node_id": nb,
                    "node_type": G_full.nodes[nb].get("node_type"),
                    "label": G_full.nodes[nb].get("label"),
                    "degree": int(G_full.degree(nb)),
                }
                for nb in sorted(G_full.neighbors(node_id))
            ]
            return {
                "node": {
                    "node_id": node_id,
                    "node_type": "case",
                    "label": f"{node_id} ({rec.get('applicant_name_masked', '')})",
                    "risk_score": risks.get(node_id, 0.0),
                    "cluster_id": cid,
                    "suspicious": cid is not None,
                    "clamped_label": state_meta["clamped_map"].get(node_id),
                },
                "neighbors": neighbors,
                "linked_cases": linked,
                "cluster_summary": clusters.get(cid) if cid else None,
            }

        # Entity node
        connected_cases = sorted(G_full.neighbors(node_id))
        ndata = G_full.nodes[node_id]
        cluster_ids = sorted({case_to_cluster[c] for c in connected_cases if c in case_to_cluster})
        return {
            "node": {
                "node_id": node_id,
                "node_type": ndata.get("node_type"),
                "label": ndata.get("label", node_id),
                "risk_score": max((risks.get(c, 0.0) for c in connected_cases), default=0.0),
                "cluster_id": cluster_ids[0] if cluster_ids else None,
                "suspicious": len(cluster_ids) > 0 or len(connected_cases) >= 3,
            },
            "neighbors": [
                {
                    "node_id": c,
                    "node_type": "case",
                    "label": app_map[c].get("applicant_name_masked", c),
                    "risk_score": risks.get(c, 0.0),
                }
                for c in connected_cases
            ],
            "linked_cases": connected_cases,
            "cluster_summary": clusters.get(cluster_ids[0]) if cluster_ids else None,
        }


# ---------------------------------------------------------------------------
# Convenience module-level wrappers
# ---------------------------------------------------------------------------


def compute_propagated_risk(
    repo: Repository,
    *,
    alpha: float = 0.5,
    iterations: int = 3,
    persist: bool = True,
) -> dict[str, float]:
    risks, _, _ = LinkAnalyzer(repo).compute_propagated_risk(
        alpha=alpha, iterations=iterations, persist=persist
    )
    return risks


def analyze_case_links(
    repo: Repository,
    case_id: str,
    *,
    extra_record: Optional[dict[str, Any]] = None,
    persist: bool = False,
) -> LinkAnalysisResult:
    return LinkAnalyzer(repo).analyze_case(
        case_id, extra_record=extra_record, persist=persist
    )


def apply_feedback_propagation(repo: Repository, case_id: str, label: int) -> list[str]:
    return LinkAnalyzer(repo).apply_feedback_propagation(case_id, label)


def build_graph_response(
    repo: Repository,
    *,
    cluster_id: Optional[str] = None,
    suspicious_only: bool = False,
    limit_cases: int = 120,
) -> GraphResponse:
    return LinkAnalyzer(repo).build_graph_response(
        cluster_id=cluster_id,
        suspicious_only=suspicious_only,
        limit_cases=limit_cases,
    )


def inspect_node(repo: Repository, node_id: str) -> Optional[dict[str, Any]]:
    return LinkAnalyzer(repo).inspect_node(node_id)
