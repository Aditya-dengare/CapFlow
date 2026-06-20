import React from 'react';
import { X, History, Trash2, Calendar } from 'lucide-react';

export default function HistorySidebar({ isOpen, onClose, history, onRestore, onClearHistory }) {
  
  const handleItemClick = (item) => {
    onRestore(item);
    onClose();
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear your caption history? This cannot be undone.')) {
      onClearHistory();
    }
  };

  // Convert ISO string to readable time
  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    } catch (e) {
      return '';
    }
  };

  return (
    <>
      {/* Overlay backdrop */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      {/* Slide-out Sidebar */}
      <div className={`sidebar-content ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="sidebar-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <History size={20} style={{ color: 'var(--accent-purple)' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Generation History</h3>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {history.length > 0 && (
              <button 
                type="button" 
                className="btn-icon" 
                onClick={handleClear}
                style={{ width: '2rem', height: '2rem' }}
                title="Clear history"
                aria-label="Clear history"
              >
                <Trash2 size={14} style={{ color: 'rgba(239, 68, 68, 0.9)' }} />
              </button>
            )}
            <button className="btn-icon" onClick={onClose} style={{ width: '2rem', height: '2rem' }} aria-label="Close sidebar">
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="sidebar-body">
          {history.length === 0 ? (
            <div className="empty-history">
              <History className="empty-history-icon" />
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>No history yet</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', maxWidth: '200px' }}>
                Your generated posts will be saved locally in this browser.
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div 
                key={item.id} 
                className="history-item" 
                onClick={() => handleItemClick(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleItemClick(item);
                  }
                }}
              >
                {item.image && (
                  <div className="history-thumbnail">
                    <img src={item.image} alt="Thumbnail preview" />
                  </div>
                )}
                <div className="history-details">
                  <div className="history-meta">
                    {item.platform} • {item.tone}
                  </div>
                  <div className="history-preview-text">
                    {item.results?.main || 'Generated caption'}
                  </div>
                  <div className="history-time">
                    <Calendar size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.2rem' }} />
                    {formatTime(item.timestamp)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
