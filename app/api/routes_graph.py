"""Graph & Link Analysis API routes for mule-ring visualization and node inspection."""

from __future__ import annotations

from typing import Any, Optional

from fastapi import APIRouter, HTTPException, Query, Request

from app.api.pii import mask_ip, redact_pii_text
from app.contracts.schemas import GraphResponse
from app.graph.link_analysis import LinkAnalyzer

router = APIRouter(prefix="/api/graph", tags=["graph"])


def _mask_graph_response(resp: GraphResponse) -> GraphResponse:
    """Ensure IP labels and metadata never expose raw PII in graph API responses."""
    masked_nodes = []
    for node in resp.nodes:
        if node.node_type == "ip":
            masked_nodes.append(node.model_copy(update={"label": mask_ip(node.label)}))
        elif node.node_type == "case":
            masked_nodes.append(
                node.model_copy(update={"label": redact_pii_text(node.label)})
            )
        else:
            masked_nodes.append(node)
    return resp.model_copy(update={"nodes": masked_nodes})


@router.get("", response_model=GraphResponse)
def get_graph(
    request: Request,
    cluster_id: Optional[str] = Query(default=None),
    suspicious_only: bool = Query(default=False),
    limit_cases: int = Query(default=120, ge=1, le=500),
) -> GraphResponse:
    """Return interactive entity-application graph nodes, edges, and suspicious clusters."""
    analyzer = LinkAnalyzer(request.app.state.repo)
    raw = analyzer.build_graph_response(
        cluster_id=cluster_id,
        suspicious_only=suspicious_only,
        limit_cases=limit_cases,
    )
    return _mask_graph_response(raw)


@router.get("/node/{node_id}")
def inspect_graph_node(node_id: str, request: Request) -> dict[str, Any]:
    """Inspect a specific graph node (case, device, ip, phone, face_cluster, doc_template)."""
    analyzer = LinkAnalyzer(request.app.state.repo)
    result = analyzer.inspect_node(node_id)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Graph node '{node_id}' not found.")

    node_info = dict(result.get("node", {}))
    if node_info.get("node_type") == "ip" and node_info.get("label"):
        node_info["label"] = mask_ip(str(node_info["label"]))
    elif node_info.get("node_type") == "case" and node_info.get("label"):
        node_info["label"] = redact_pii_text(str(node_info["label"]))

    masked_neighbors = []
    for nb in result.get("neighbors", []):
        nb_copy = dict(nb)
        if nb_copy.get("node_type") == "ip" and nb_copy.get("label"):
            nb_copy["label"] = mask_ip(str(nb_copy["label"]))
        elif nb_copy.get("node_type") == "case" and nb_copy.get("label"):
            nb_copy["label"] = redact_pii_text(str(nb_copy["label"]))
        masked_neighbors.append(nb_copy)

    return {
        "node": node_info,
        "neighbors": masked_neighbors,
        "linked_cases": list(result.get("linked_cases", [])),
        "cluster_summary": result.get("cluster_summary"),
    }
