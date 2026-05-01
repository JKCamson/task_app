import React, { useState } from 'react';
import { Plus, LayoutList, FileText } from 'lucide-react';

const Custom = () => {
  const [pages, setPages] = useState([
    { id: 1, title: 'Gym Routine', type: 'list' },
    { id: 2, title: 'Grocery List', type: 'list' },
    { id: 3, title: 'Project Notes', type: 'text' }
  ]);

  return (
    <div className="page-container">
      <header className="page-header" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="text-gradient">My Pages</h1>
        <button className="btn-icon">
          <Plus size={20} />
        </button>
      </header>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {pages.map(page => (
          <div key={page.id} className="glass-panel" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
            <div style={{ padding: '0.75rem', background: 'var(--bg-surface)', borderRadius: '0.75rem', color: 'var(--primary)' }}>
              {page.type === 'list' ? <LayoutList size={24} /> : <FileText size={24} />}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{page.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{page.type === 'list' ? 'Checklist' : 'Notes'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Custom;
