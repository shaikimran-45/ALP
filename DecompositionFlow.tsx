import React from 'react';

interface Node {
    id: string;
    label: string;
    x: number;
    y: number;
    color: string;
}

interface DecompositionFlowProps {
    active?: boolean;
}

export default function DecompositionFlow({ active }: DecompositionFlowProps) {
    const nodes: Node[] = [
        { id: 'ceo', label: 'STRATEGIC_DIRECTIVE', x: 400, y: 50, color: 'var(--indra-blue)' },
        { id: 'orch', label: 'CORE_ORCHESTRATOR', x: 400, y: 150, color: 'var(--indra-blue)' },
        { id: 'sales', label: 'SALES_BIDDING', x: 100, y: 300, color: '#f59e0b' },
        { id: 'ops', label: 'OPERATIONS', x: 250, y: 300, color: 'var(--matrix-green)' },
        { id: 'fin', label: 'FINANCE', x: 400, y: 300, color: '#6366f1' },
        { id: 'hr', label: 'HR_WORKFORCE', x: 550, y: 300, color: '#ec4899' },
        { id: 'client', label: 'RELATIONS', x: 700, y: 300, color: '#06b6d4' },
    ];

    const edges = [
        { from: 'ceo', to: 'orch' },
        { from: 'orch', to: 'sales' },
        { from: 'orch', to: 'ops' },
        { from: 'orch', to: 'fin' },
        { from: 'orch', to: 'hr' },
        { from: 'orch', to: 'client' },
    ];

    return (
        <div className="glass-panel" style={{ padding: '32px', overflow: 'hidden', position: 'relative', border: '1px solid rgba(0, 242, 255, 0.05)' }}>
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 20, letterSpacing: 2 }}>// DECOMPOSITION_TOPOLOGY_v1.5</div>

            {active && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(5, 7, 10, 0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10, borderRadius: '12px' }}>
                    <div className="mono neon-text-blue" style={{ fontWeight: 800, fontSize: '18px', animation: 'blink 1s infinite' }}>[ ORCHESTRATOR_THINKING_IN_PROGRESS ]</div>
                    <style>{`@keyframes blink { 0% { opacity: 0.4; } 50% { opacity: 1; } 100% { opacity: 0.4; } }`}</style>
                </div>
            )}

            <svg width="100%" height="340" viewBox="100 0 600 340" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orientation="auto" markerUnits="strokeWidth">
                        <path d="M0,0 L0,6 L9,3 z" fill={active ? "var(--indra-blue)" : "rgba(255,255,255,0.1)"} />
                    </marker>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Edges */}
                {edges.map((edge, i) => {
                    const fromNode = nodes.find(n => n.id === edge.from)!;
                    const toNode = nodes.find(n => n.id === edge.to)!;
                    return (
                        <line
                            key={i}
                            x1={fromNode.x}
                            y1={fromNode.y + 20}
                            x2={toNode.x}
                            y2={toNode.y - 20}
                            stroke={active ? "var(--indra-blue)" : "rgba(255,255,255,0.05)"}
                            strokeWidth={active ? "2" : "1"}
                            strokeDasharray={active ? "5,5" : "0"}
                            markerEnd="url(#arrow)"
                            filter={active ? "url(#glow)" : ""}
                        >
                            {active && <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />}
                        </line>
                    );
                })}

                {/* Nodes */}
                {nodes.map((node) => (
                    <g key={node.id}>
                        <rect
                            x={node.x - 70}
                            y={node.y - 20}
                            width="140"
                            height="40"
                            rx="2"
                            fill="rgba(0, 0, 0, 0.8)"
                            stroke={active ? "var(--indra-blue)" : node.color}
                            strokeWidth="1"
                            style={{ transition: 'all 0.5s' }}
                        />
                        <text
                            x={node.x}
                            y={node.y + 1}
                            fill="#fff"
                            className="mono"
                            fontSize="9"
                            fontWeight="700"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            style={{ letterSpacing: '1px' }}
                        >
                            {node.label}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    );
}
