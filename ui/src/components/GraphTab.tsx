import {
  AlertTriangle,
  Crosshair,
  ExternalLink,
  Filter,
  GitBranch,
  Loader2,
  Maximize2,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react';
import { getGraph, getGraphNode } from '../api/client';
import type {
  GraphEdge,
  GraphNode,
  GraphNodeDetailResponse,
  GraphNodeType,
  GraphResponse,
} from '../types';
import { getRiskBand } from './RiskBadges';

interface GraphTabProps {
  initialClusterId?: string | null;
  onOpenCaseInQueue?: (caseId: string) => void;
}

interface PositionedNode extends GraphNode {
  x: number;
  y: number;
}

const NODE_TYPE_COLORS: Record<GraphNodeType, string> = {
  case: '#38bdf8',
  device: '#f59e0b',
  ip: '#06b6d4',
  phone: '#10b981',
  face_cluster: '#f43f5e',
  doc_template: '#eab308',
};

const NODE_TYPE_LABELS: Record<GraphNodeType, string> = {
  case: 'Case',
  device: 'Device',
  ip: 'IP Address',
  phone: 'Phone',
  face_cluster: 'Face Cluster',
  doc_template: 'Doc Template',
};

function computeDeterministicLayout(
  nodes: GraphNode[],
  edges: GraphEdge[],
  width = 860,
  height = 560
): PositionedNode[] {
  if (nodes.length === 0) return [];

  const cx = width / 2;
  const cy = height / 2;

  // Group nodes by cluster_id for initial radial cluster seeding
  const clusterKeys = Array.from(
    new Set(nodes.map((n) => n.cluster_id ?? '__solo__'))
  ).sort();

  const clusterCenters = new Map<string, { x: number; y: number }>();
  const nonSolo = clusterKeys.filter((k) => k !== '__solo__');
  nonSolo.forEach((cid, idx) => {
    const angle = (idx / Math.max(1, nonSolo.length)) * Math.PI * 2 - Math.PI / 2;
    const rad = nonSolo.length === 1 ? 0 : Math.min(width, height) * 0.36;
    clusterCenters.set(cid, {
      x: cx + Math.cos(angle) * rad,
      y: cy + Math.sin(angle) * rad,
    });
  });
  clusterCenters.set('__solo__', { x: cx, y: cy });

  const posMap = new Map<string, { x: number; y: number }>();
  const clusterCounts = new Map<string, number>();

  nodes.forEach((n, idx) => {
    const cKey = n.cluster_id ?? '__solo__';
    const count = clusterCounts.get(cKey) ?? 0;
    clusterCounts.set(cKey, count + 1);

    const center = clusterCenters.get(cKey) ?? { x: cx, y: cy };
    const angle = (count * 2.39996 + idx * 0.37) % (Math.PI * 2);
    const radius =
      cKey === '__solo__'
        ? Math.min(width, height) * (0.34 + (count % 4) * 0.04)
        : 36 + (count % 5) * 22;

    posMap.set(n.node_id, {
      x: Math.max(46, Math.min(width - 46, center.x + Math.cos(angle) * radius)),
      y: Math.max(46, Math.min(height - 46, center.y + Math.sin(angle) * radius)),
    });
  });

  // Lightweight deterministic spring-repulsion relaxation (capped for speed)
  const limitedNodes = nodes.slice(0, 140);
  const iterations = limitedNodes.length > 80 ? 22 : 40;

  for (let iter = 0; iter < iterations; iter += 1) {
    const disp = new Map<string, { dx: number; dy: number }>();
    limitedNodes.forEach((n) => disp.set(n.node_id, { dx: 0, dy: 0 }));

    // Repulsion
    for (let i = 0; i < limitedNodes.length; i += 1) {
      const a = limitedNodes[i];
      const pa = posMap.get(a.node_id)!;
      for (let j = i + 1; j < limitedNodes.length; j += 1) {
        const b = limitedNodes[j];
        const pb = posMap.get(b.node_id)!;
        const vx = pa.x - pb.x;
        const vy = pa.y - pb.y;
        const distSq = Math.max(25, vx * vx + vy * vy);
        const dist = Math.sqrt(distSq);
        const force = 620 / distSq;
        const fx = (vx / dist) * force;
        const fy = (vy / dist) * force;
        disp.get(a.node_id)!.dx += fx;
        disp.get(a.node_id)!.dy += fy;
        disp.get(b.node_id)!.dx -= fx;
        disp.get(b.node_id)!.dy -= fy;
      }
    }

    // Edge attraction
    for (const e of edges) {
      const pa = posMap.get(e.source);
      const pb = posMap.get(e.target);
      const da = disp.get(e.source);
      const db = disp.get(e.target);
      if (!pa || !pb || !da || !db) continue;
      const vx = pb.x - pa.x;
      const vy = pb.y - pa.y;
      const dist = Math.max(1, Math.sqrt(vx * vx + vy * vy));
      const targetLen = 78;
      const force = (dist - targetLen) * 0.045;
      const fx = (vx / dist) * force;
      const fy = (vy / dist) * force;
      da.dx += fx;
      da.dy += fy;
      db.dx -= fx;
      db.dy -= fy;
    }

    // Apply displacement + gentle pull to cluster center
    for (const n of limitedNodes) {
      const p = posMap.get(n.node_id)!;
      const d = disp.get(n.node_id)!;
      const center = clusterCenters.get(n.cluster_id ?? '__solo__') ?? { x: cx, y: cy };
      const pull = 0.03;
      const nx = p.x + Math.max(-14, Math.min(14, d.dx)) + (center.x - p.x) * pull;
      const ny = p.y + Math.max(-14, Math.min(14, d.dy)) + (center.y - p.y) * pull;
      p.x = Math.max(38, Math.min(width - 38, nx));
      p.y = Math.max(38, Math.min(height - 38, ny));
    }
  }

  return nodes.map((n) => {
    const p = posMap.get(n.node_id) ?? { x: cx, y: cy };
    return { ...n, x: p.x, y: p.y };
  });
}

function renderNodeShape(node: PositionedNode, isSelected: boolean) {
  const baseColor = NODE_TYPE_COLORS[node.node_type] ?? '#38bdf8';
  const fill = node.suspicious ? '#ef4444' : baseColor;
  const stroke = isSelected ? '#f8fafc' : node.suspicious ? '#fca5a5' : '#0b111b';
  const strokeWidth = isSelected ? 2.4 : 1.4;

  switch (node.node_type) {
    case 'case': {
      const r = node.suspicious ? 11 : 9.5;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const ang = (Math.PI / 3) * i - Math.PI / 6;
        return `${(node.x + r * Math.cos(ang)).toFixed(1)},${(node.y + r * Math.sin(ang)).toFixed(1)}`;
      }).join(' ');
      return <polygon points={pts} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
    }
    case 'device':
      return (
        <rect
          x={node.x - 8}
          y={node.y - 8}
          width={16}
          height={16}
          rx={2}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      );
    case 'ip': {
      const r = 9.5;
      const pts = `${node.x},${node.y - r} ${node.x + r},${node.y} ${node.x},${node.y + r} ${node.x - r},${node.y}`;
      return <polygon points={pts} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
    }
    case 'doc_template': {
      const r = 9.5;
      const pts = `${node.x},${node.y - r} ${node.x + r * 0.9},${node.y + r * 0.75} ${node.x - r * 0.9},${node.y + r * 0.75}`;
      return <polygon points={pts} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
    }
    case 'face_cluster':
      return (
        <g>
          <circle
            cx={node.x}
            cy={node.y}
            r={11}
            fill="none"
            stroke={fill}
            strokeWidth={1.6}
          />
          <circle
            cx={node.x}
            cy={node.y}
            r={6.5}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        </g>
      );
    case 'phone':
    default:
      return (
        <circle
          cx={node.x}
          cy={node.y}
          r={8}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      );
  }
}

export function GraphTab({ initialClusterId, onOpenCaseInQueue }: GraphTabProps) {
  const [clusterFilter, setClusterFilter] = useState<string>(initialClusterId ?? 'all');
  const [suspiciousOnly, setSuspiciousOnly] = useState<boolean>(true);
  const [enabledTypes, setEnabledTypes] = useState<Record<GraphNodeType, boolean>>({
    case: true,
    device: true,
    ip: true,
    phone: true,
    face_cluster: true,
    doc_template: true,
  });

  const [graph, setGraph] = useState<GraphResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [nodeDetail, setNodeDetail] = useState<GraphNodeDetailResponse | null>(null);
  const [loadingNode, setLoadingNode] = useState<boolean>(false);
  const [nodeError, setNodeError] = useState<string | null>(null);

  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (initialClusterId) {
      setClusterFilter(initialClusterId);
    }
  }, [initialClusterId]);

  const fetchGraph = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getGraph({
        cluster_id: clusterFilter,
        suspicious_only: suspiciousOnly,
        limit_cases: 120,
      });
      setGraph(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Entity Link Graph');
    } finally {
      setLoading(false);
    }
  }, [clusterFilter, suspiciousOnly]);

  useEffect(() => {
    fetchGraph();
  }, [fetchGraph]);

  const inspectNode = useCallback(async (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setLoadingNode(true);
    setNodeError(null);
    try {
      const detail = await getGraphNode(nodeId);
      setNodeDetail(detail);
    } catch (err) {
      setNodeError(err instanceof Error ? err.message : 'Unable to inspect node');
      setNodeDetail(null);
    } finally {
      setLoadingNode(false);
    }
  }, []);

  const visibleNodes = useMemo(() => {
    if (!graph) return [];
    return graph.nodes.filter((n) => enabledTypes[n.node_type] !== false);
  }, [graph, enabledTypes]);

  const visibleNodeSet = useMemo(
    () => new Set(visibleNodes.map((n) => n.node_id)),
    [visibleNodes]
  );

  const visibleEdges = useMemo(() => {
    if (!graph) return [];
    return graph.edges.filter(
      (e) => visibleNodeSet.has(e.source) && visibleNodeSet.has(e.target)
    );
  }, [graph, visibleNodeSet]);

  const positionedNodes = useMemo(
    () => computeDeterministicLayout(visibleNodes, visibleEdges, 860, 560),
    [visibleNodes, visibleEdges]
  );

  const posLookup = useMemo(() => {
    const m = new Map<string, PositionedNode>();
    positionedNodes.forEach((n) => m.set(n.node_id, n));
    return m;
  }, [positionedNodes]);

  const neighborIdSet = useMemo(() => {
    const s = new Set<string>();
    if (!selectedNodeId) return s;
    s.add(selectedNodeId);
    visibleEdges.forEach((e) => {
      if (e.source === selectedNodeId) s.add(e.target);
      if (e.target === selectedNodeId) s.add(e.source);
    });
    return s;
  }, [selectedNodeId, visibleEdges]);

  const handleSvgMouseDown = (e: MouseEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).tagName.toLowerCase() === 'svg') {
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleSvgMouseMove = (e: MouseEvent<SVGSVGElement>) => {
    if (!dragStart) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleSvgMouseUp = () => {
    setDragStart(null);
  };

  const toggleNodeType = (t: GraphNodeType) => {
    setEnabledTypes((prev) => ({ ...prev, [t]: !prev[t] }));
  };

  return (
    <div data-testid="graph-workspace-root">
      {/* KPI Telemetry Bar */}
      <div className="kpi-grid">
        <div className="kpi-tile">
          <span className="kpi-label">Graph Cases</span>
          <span className="kpi-value">{graph?.total_cases ?? 0}</span>
          <span className="kpi-delta">Active onboarding entities</span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Link Clusters</span>
          <span className="kpi-value">{graph?.total_clusters ?? 0}</span>
          <span className="kpi-delta">Connected identity rings</span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Suspicious Rings</span>
          <span className="kpi-value" style={{ color: '#f87171' }}>
            {graph?.suspicious_clusters.length ?? 0}
          </span>
          <span className="kpi-delta">Mule / shared-device rings</span>
        </div>
        <div className="kpi-tile">
          <span className="kpi-label">Visible Topology</span>
          <span className="kpi-value" style={{ color: '#38bdf8' }}>
            {visibleNodes.length} / {visibleEdges.length}
          </span>
          <span className="kpi-delta">Nodes / Entity edges</span>
        </div>
      </div>

      {error && (
        <div className="banner-alert banner-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      <div className="graph-workspace">
        {/* Left: Interactive SVG Entity-Link Graph */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <GitBranch size={15} color="#38bdf8" />
                Entity-Link Mule-Ring Intelligence Graph
              </h2>
              <p className="card-subtitle">
                Click any node to inspect neighbor risk propagation via GET /api/graph/node/&#123;node_id&#125;. Drag background to pan.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.2).toFixed(2)))}
                title="Zoom In"
              >
                <ZoomIn size={13} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.2).toFixed(2)))}
                title="Zoom Out"
              >
                <ZoomOut size={13} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                title="Reset View"
              >
                <Maximize2 size={13} />
                Reset
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={fetchGraph}
                disabled={loading}
              >
                <RefreshCw size={12} className={loading ? 'spinner' : ''} />
                Refresh
              </button>
            </div>
          </div>

          <div className="card-body">
            <div className="graph-toolbar">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <label htmlFor="graph-cluster-select" className="field-label">
                  <Filter size={11} /> CLUSTER
                </label>
                <select
                  id="graph-cluster-select"
                  data-testid="graph-cluster-select"
                  className="select"
                  style={{ width: 200 }}
                  value={clusterFilter}
                  onChange={(e) => setClusterFilter(e.target.value)}
                >
                  <option value="all">All Clusters</option>
                  {(graph?.suspicious_clusters ?? []).map((cl) => (
                    <option key={cl.cluster_id} value={cl.cluster_id}>
                      {cl.cluster_id} ({cl.case_count ?? cl.size ?? '?'} cases)
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  data-testid="graph-suspicious-toggle"
                  className={`toggle-pill ${suspiciousOnly ? 'active-pii' : ''}`}
                  onClick={() => setSuspiciousOnly((v) => !v)}
                >
                  <AlertTriangle size={12} />
                  Suspicious Only: {suspiciousOnly ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  data-testid="focus-top-mule-ring-btn"
                  className={`btn btn-sm ${
                    graph?.suspicious_clusters?.[0] &&
                    clusterFilter === graph.suspicious_clusters[0].cluster_id
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                  disabled={!graph?.suspicious_clusters?.length}
                  onClick={() => {
                    const topCluster = graph?.suspicious_clusters?.[0];
                    if (!topCluster) return;
                    setClusterFilter(topCluster.cluster_id);
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                  title={
                    graph?.suspicious_clusters?.[0]
                      ? `Isolate ${graph.suspicious_clusters[0].cluster_id}`
                      : 'No suspicious clusters available'
                  }
                >
                  <Crosshair size={12} />
                  Focus Top Mule Ring
                </button>
              </div>

              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {(Object.keys(NODE_TYPE_LABELS) as GraphNodeType[]).map((nt) => (
                  <button
                    key={nt}
                    type="button"
                    className={`toggle-pill ${enabledTypes[nt] ? 'active-cyan' : ''}`}
                    style={{ padding: '3px 7px', fontSize: 10.5 }}
                    onClick={() => toggleNodeType(nt)}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: NODE_TYPE_COLORS[nt],
                        display: 'inline-block',
                      }}
                    />
                    {NODE_TYPE_LABELS[nt]}
                  </button>
                ))}
              </div>
            </div>

            {loading && !graph ? (
              <div className="graph-svg-container empty-state" style={{ justifyContent: 'center' }}>
                <Loader2 size={24} className="spinner" color="#38bdf8" />
                <span>Building entity-link topology...</span>
              </div>
            ) : positionedNodes.length === 0 ? (
              <div className="graph-svg-container empty-state" style={{ justifyContent: 'center' }}>
                <GitBranch size={26} />
                <strong>No graph nodes match current filters</strong>
                <span>Disable Suspicious Only or select All Clusters to view full graph.</span>
              </div>
            ) : (
              <div className="graph-svg-container">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 860 560"
                  onMouseDown={handleSvgMouseDown}
                  onMouseMove={handleSvgMouseMove}
                  onMouseUp={handleSvgMouseUp}
                  onMouseLeave={handleSvgMouseUp}
                  style={{ cursor: dragStart ? 'grabbing' : 'grab' }}
                >
                  <g
                    transform={`translate(${430 + pan.x}, ${280 + pan.y}) scale(${zoom}) translate(-430, -280)`}
                  >
                    {/* Edges */}
                    {visibleEdges.map((edge, idx) => {
                      const src = posLookup.get(edge.source);
                      const dst = posLookup.get(edge.target);
                      if (!src || !dst) return null;
                      const isRingEdge = src.suspicious || dst.suspicious;
                      const isHighlighted =
                        selectedNodeId !== null &&
                        (edge.source === selectedNodeId || edge.target === selectedNodeId);
                      const dimmed = selectedNodeId !== null && !isHighlighted;

                      return (
                        <line
                          key={`${edge.source}-${edge.target}-${idx}`}
                          x1={src.x}
                          y1={src.y}
                          x2={dst.x}
                          y2={dst.y}
                          stroke={
                            isHighlighted
                              ? '#38bdf8'
                              : isRingEdge
                                ? 'rgba(239, 68, 68, 0.55)'
                                : 'rgba(100, 116, 139, 0.35)'
                          }
                          strokeWidth={isHighlighted ? 2.2 : isRingEdge ? 1.5 : 1}
                          strokeDasharray={isRingEdge && !isHighlighted ? '4 2' : undefined}
                          opacity={dimmed ? 0.16 : 1}
                        />
                      );
                    })}

                    {/* Nodes */}
                    {positionedNodes.map((node) => {
                      const isSelected = node.node_id === selectedNodeId;
                      const isNeighbor = neighborIdSet.has(node.node_id);
                      const dimmed = selectedNodeId !== null && !isNeighbor;
                      const isHighRiskHub =
                        node.suspicious &&
                        (node.node_type !== 'case' || node.risk_score >= 0.7);

                      return (
                        <g
                          key={node.node_id}
                          style={{ cursor: 'pointer' }}
                          opacity={dimmed ? 0.25 : 1}
                          onClick={(e) => {
                            e.stopPropagation();
                            inspectNode(node.node_id);
                          }}
                        >
                          {isHighRiskHub && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={17}
                              fill="none"
                              stroke="rgba(239, 68, 68, 0.7)"
                              strokeWidth={1.3}
                              className="graph-pulse-ring graph-pulse-threat"
                            />
                          )}
                          {isSelected && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={18}
                              fill="rgba(56, 189, 248, 0.1)"
                              stroke="#38bdf8"
                              strokeWidth={1.6}
                              className="graph-pulse-ring graph-pulse-selected"
                            />
                          )}
                          {node.suspicious && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={16}
                              fill="rgba(239, 68, 68, 0.14)"
                              stroke="rgba(239, 68, 68, 0.55)"
                              strokeWidth={1}
                              strokeDasharray="3 2"
                            />
                          )}
                          {renderNodeShape(node, isSelected)}
                          {(positionedNodes.length <= 48 ||
                            isSelected ||
                            isNeighbor ||
                            node.node_type === 'case') && (
                            <text
                              x={node.x}
                              y={node.y + 20}
                              textAnchor="middle"
                              fill={isSelected ? '#f8fafc' : '#cbd5e1'}
                              fontSize="8.5"
                              fontFamily="JetBrains Mono, monospace"
                            >
                              {node.node_type === 'case'
                                ? node.node_id
                                : node.label.length > 16
                                  ? `${node.label.slice(0, 14)}..`
                                  : node.label}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>
            )}

            <div className="graph-legend">
              {(Object.keys(NODE_TYPE_LABELS) as GraphNodeType[]).map((nt) => (
                <span key={nt} className="legend-item">
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: nt === 'phone' || nt === 'face_cluster' ? '50%' : 2,
                      background: NODE_TYPE_COLORS[nt],
                    }}
                  />
                  {NODE_TYPE_LABELS[nt]}
                </span>
              ))}
              <span className="legend-item">
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    border: '1px dashed #ef4444',
                    background: 'rgba(239, 68, 68, 0.2)',
                  }}
                />
                Suspicious / Ring Halo
              </span>
            </div>
          </div>
        </section>

        {/* Right: Node Inspector & Suspicious Clusters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <section className="card" data-testid="graph-node-inspector">
            <div className="card-header">
              <div>
                <h2 className="card-title">Node Intelligence Inspector</h2>
                <p className="card-subtitle">
                  Neighbor risk propagation &amp; linked entity drilldown
                </p>
              </div>
            </div>

            <div className="card-body">
              {loadingNode ? (
                <div className="empty-state" style={{ padding: 20 }}>
                  <Loader2 size={20} className="spinner" color="#38bdf8" />
                  <span>Querying node neighbors...</span>
                </div>
              ) : nodeError ? (
                <div className="banner-alert banner-error" style={{ marginBottom: 0 }}>
                  <span>{nodeError}</span>
                </div>
              ) : !nodeDetail ? (
                <div className="empty-state" style={{ padding: 20 }}>
                  <GitBranch size={24} color="#38bdf8" />
                  <strong>Select a graph node</strong>
                  <span>
                    Click any Case, Device, IP, Phone, or Face Cluster node on the canvas to inspect its ring topology.
                  </span>
                </div>
              ) : (
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      paddingBottom: 10,
                      borderBottom: '1px solid var(--border-hairline)',
                      marginBottom: 10,
                    }}
                  >
                    <div>
                      <div className="micro-label">{nodeDetail.node.node_type}</div>
                      <div className="mono" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-bright)' }}>
                        {nodeDetail.node.label}
                      </div>
                      <div className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                        {nodeDetail.node.node_id}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span className={`badge badge-${getRiskBand(nodeDetail.node.risk_score)}`}>
                        RISK {(nodeDetail.node.risk_score * 100).toFixed(0)}%
                      </span>
                      {nodeDetail.node.cluster_id && (
                        <div style={{ marginTop: 4 }}>
                          <span className="badge badge-high">{nodeDetail.node.cluster_id}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {nodeDetail.cluster_summary && (
                    <div
                      style={{
                        padding: 9,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-hairline)',
                        borderRadius: 4,
                        marginBottom: 10,
                        fontSize: 11.5,
                      }}
                    >
                      <div className="micro-label" style={{ marginBottom: 4 }}>
                        Cluster Summary
                      </div>
                      <div className="mono" style={{ color: 'var(--text-secondary)' }}>
                        {Object.entries(nodeDetail.cluster_summary)
                          .slice(0, 5)
                          .map(([k, v]) => `${k}: ${String(v)}`)
                          .join(' • ')}
                      </div>
                    </div>
                  )}

                  <div className="section-heading" style={{ marginTop: 4 }}>
                    Connected Neighbors ({nodeDetail.neighbors.length})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 180, overflowY: 'auto' }}>
                    {nodeDetail.neighbors.map((nb) => (
                      <button
                        key={nb.node_id}
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ justifyContent: 'space-between', width: '100%' }}
                        onClick={() => inspectNode(nb.node_id)}
                      >
                        <span className="mono">
                          [{nb.node_type}] {nb.label}
                        </span>
                        <span className={`badge badge-${getRiskBand(nb.risk_score)}`}>
                          {(nb.risk_score * 100).toFixed(0)}%
                        </span>
                      </button>
                    ))}
                    {nodeDetail.neighbors.length === 0 && (
                      <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                        No adjacent entities recorded.
                      </span>
                    )}
                  </div>

                  <div className="section-heading">
                    Linked Cases ({nodeDetail.linked_cases.length})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {nodeDetail.linked_cases.map((lc, i) => {
                      const cid = String(lc.case_id ?? lc.id ?? `case_${i}`);
                      return (
                        <div
                          key={cid}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '6px 8px',
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-hairline)',
                            borderRadius: 4,
                            fontSize: 11.5,
                          }}
                        >
                          <div>
                            <span className="mono" style={{ fontWeight: 600 }}>
                              {cid}
                            </span>
                            {typeof lc.status === 'string' && (
                              <span className="tag-chip" style={{ marginLeft: 6 }}>
                                {lc.status}
                              </span>
                            )}
                          </div>
                          {onOpenCaseInQueue && (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => onOpenCaseInQueue(cid)}
                            >
                              <ExternalLink size={11} />
                              Triage
                            </button>
                          )}
                        </div>
                      );
                    })}
                    {nodeDetail.linked_cases.length === 0 && (
                      <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                        No linked case records on this node.
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Suspicious Clusters Quick Table */}
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Detected Mule-Ring Clusters</h2>
            </div>
            <div className="table-scroll" style={{ maxHeight: 220 }}>
              {graph && graph.suspicious_clusters.length > 0 ? (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Cluster ID</th>
                      <th>Cases</th>
                      <th>Max Risk</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {graph.suspicious_clusters.map((cl) => (
                      <tr key={cl.cluster_id}>
                        <td className="mono">{cl.cluster_id}</td>
                        <td className="mono">{cl.case_count ?? cl.size ?? '—'}</td>
                        <td>
                          <span className="badge badge-high">
                            {typeof cl.max_risk === 'number'
                              ? `${(cl.max_risk * 100).toFixed(0)}%`
                              : typeof cl.avg_risk === 'number'
                                ? `${(cl.avg_risk * 100).toFixed(0)}%`
                                : 'HIGH'}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => setClusterFilter(cl.cluster_id)}
                          >
                            Isolate
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state" style={{ padding: 14 }}>
                  <span>No suspicious clusters detected yet.</span>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
