import React from 'react';
import { Smartphone, Clock, AlertTriangle } from 'lucide-react';

const ScreenTime = () => {
  // Mock data for the PWA MVP
  const apps = [
    { name: 'Instagram', time: '2h 15m', percentage: 65, color: '#ec4899' },
    { name: 'YouTube', time: '1h 30m', percentage: 45, color: '#ef4444' },
    { name: 'Chrome', time: '45m', percentage: 25, color: '#3b82f6' },
    { name: 'TikTok', time: '30m', percentage: 15, color: '#8b5cf6' }
  ];

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <header className="page-header">
        <h1 className="text-gradient">Screen Time</h1>
      </header>

      <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Total Today</h2>
        <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--primary)', lineHeight: '1' }}>
          5h 0m
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem', color: 'var(--danger)', fontSize: '0.875rem' }}>
          <AlertTriangle size={16} />
          <span>+45m from yesterday</span>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Smartphone size={20} className="text-gradient" /> App Usage
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {apps.map((app, index) => (
            <div key={index}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                <span style={{ fontWeight: '500' }}>{app.name}</span>
                <span style={{ color: 'var(--text-muted)' }}>{app.time}</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-surface)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${app.percentage}%`, height: '100%', background: app.color, borderRadius: '4px' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--primary-glow)', borderRadius: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
        <Clock size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
        <p><strong>Note:</strong> This is a mock dashboard for the web MVP. To read actual Android/iOS screen time, this app will need to be wrapped natively (e.g., via Capacitor) to request OS-level usage permissions.</p>
      </div>
    </div>
  );
};

export default ScreenTime;
