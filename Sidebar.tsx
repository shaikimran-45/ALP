import React from 'react';

type View = 'dashboard' | 'agents' | 'projects' | 'governance' | 'analytics';

interface SidebarProps {
    currentView: View;
    onViewChange: (view: View) => void;
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
    const menuItems = [
        { id: 'dashboard', label: 'HUB_COMMAND', icon: '🖥️' },
        { id: 'agents', label: 'AGENT_MATRIX', icon: '🤖' },
        { id: 'projects', label: 'PORTFOLIO_SYNC', icon: '🏗️' },
        { id: 'governance', label: 'GOV_PROTOCOLS', icon: '🔒' },
        { id: 'analytics', label: 'KPI_TELEMETRY', icon: '📊' },
    ];

    return (
        <div className="glass-panel" style={{
            width: '280px',
            height: '100vh',
            borderRadius: 0,
            borderLeft: 'none',
            borderTop: 'none',
            borderBottom: 'none',
            padding: '40px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 1000
        }}>
            <div style={{ marginBottom: '48px', padding: '0 8px' }}>
                <div className="mono neon-text-blue" style={{ fontSize: '22px', fontWeight: 900, letterSpacing: '2px' }}>AEOS_v1.5</div>
                <div className="mono" style={{ fontSize: '9px', color: 'var(--text-muted)', marginTop: '4px', letterSpacing: '1px' }}>AGENTIC_ENTERPRISE_OS</div>
            </div>

            {menuItems.map((item) => (
                <button
                    key={item.id}
                    onClick={() => onViewChange(item.id as View)}
                    className="mono"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        padding: '14px 20px',
                        borderRadius: '4px',
                        border: '1px solid transparent',
                        background: currentView === item.id ? 'rgba(0, 242, 255, 0.05)' : 'transparent',
                        color: currentView === item.id ? 'var(--indra-blue)' : 'var(--text-muted)',
                        borderColor: currentView === item.id ? 'rgba(0, 242, 255, 0.2)' : 'transparent',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: currentView === item.id ? '0 0 15px rgba(0, 242, 255, 0.1)' : 'none'
                    }}
                >
                    <span style={{ fontSize: '16px', opacity: currentView === item.id ? 1 : 0.5 }}>{item.icon}</span>
                    {item.label}
                    {currentView === item.id && (
                        <div style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--indra-blue)', boxShadow: '0 0 8px var(--indra-blue)' }} />
                    )}
                </button>
            ))}

            <div style={{ marginTop: 'auto', padding: '24px 16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="mono" style={{ fontSize: '9px', color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '1px' }}>SYSTEM_CORE_SYNC</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--matrix-green)', boxShadow: '0 0 10px var(--matrix-green)' }} />
                    <span className="mono" style={{ color: 'var(--matrix-green)', fontWeight: 700 }}>NOMINAL_ACTIVE</span>
                </div>
            </div>
        </div>
    );
}
