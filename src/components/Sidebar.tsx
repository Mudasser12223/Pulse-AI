
import React from 'react';
import { Activity, Users, Settings, Bell, LayoutDashboard } from 'lucide-react';

const Sidebar: React.FC = () => {
    return (
        <aside className="glass-panel" style={{ height: 'calc(100vh - 48px)', padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                <Activity color="#38bdf8" size={32} />
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}><span className="text-gradient">Pulse AI</span></h1>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
                <NavItem icon={<Users size={20} />} label="Patients" />
                <NavItem icon={<Bell size={20} />} label="Alerts" badge="3" />
            </nav>

            <div style={{}}>
                <NavItem icon={<Settings size={20} />} label="Settings" />
            </div>
        </aside>
    );
};

const NavItem = ({ icon, label, active = false, badge }: { icon: any, label: string, active?: boolean, badge?: string }) => (
    <div
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            backgroundColor: active ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
            color: active ? '#38bdf8' : '#94a3b8',
            transition: 'all 0.2s',
            position: 'relative'
        }}
        className="nav-item"
    >
        {icon}
        <span style={{ fontWeight: 500 }}>{label}</span>
        {badge && (
            <span style={{
                position: 'absolute',
                right: '12px',
                background: '#ef4444',
                color: 'white',
                fontSize: '10px',
                padding: '2px 6px',
                borderRadius: '10px'
            }}>
                {badge}
            </span>
        )}
    </div>
);

export default Sidebar;
