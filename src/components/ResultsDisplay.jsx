import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Copy, Check, Info, FileText } from 'lucide-react';

export default function ResultsDisplay({ results, isLoading }) {
  const [activeTab, setActiveTab] = useState('main');
  const [copiedMap, setCopiedMap] = useState({});
  const [editedResults, setEditedResults] = useState({});
  const textareaRef = useRef(null);

  // Sync results when they change
  useEffect(() => {
    if (results) {
      setEditedResults({
        main: results.main || '',
        short: results.short || '',
        story: results.story || ''
      });
      // Set to main tab by default when new results arrive
      setActiveTab('main');
    } else {
      setEditedResults({});
    }
  }, [results]);

  // Auto-resize textarea height to fit content without scrollbars
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [editedResults, activeTab]);

  const handleCopy = async (tabKey) => {
    const textToCopy = editedResults[tabKey];
    if (!textToCopy) return;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedMap((prev) => ({ ...prev, [tabKey]: true }));
      setTimeout(() => {
        setCopiedMap((prev) => ({ ...prev, [tabKey]: false }));
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleTextChange = (tabKey, value) => {
    setEditedResults((prev) => ({
      ...prev,
      [tabKey]: value
    }));
  };

  // 1. Loading Skeleton state
  if (isLoading) {
    return (
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={18} className="text-accent-purple" style={{ color: 'var(--accent-purple)' }} />
          Generating Variations...
        </h3>
        
        <div className="skeleton-container">
          <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <div className="skeleton-pulse" style={{ height: '2rem', width: '80px' }}></div>
            <div className="skeleton-pulse" style={{ height: '2rem', width: '100px' }}></div>
            <div className="skeleton-pulse" style={{ height: '2rem', width: '90px' }}></div>
          </div>
          
          <div className="result-card" style={{ borderStyle: 'dashed' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div className="skeleton-pulse skeleton-title"></div>
              <div className="skeleton-pulse" style={{ height: '1.75rem', width: '70px', borderRadius: '0.5rem' }}></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="skeleton-pulse skeleton-line"></div>
              <div className="skeleton-pulse skeleton-line"></div>
              <div className="skeleton-pulse skeleton-line"></div>
              <div className="skeleton-pulse skeleton-line-short"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Empty/Placeholder state
  if (!results || Object.keys(results).length === 0) {
    return (
      <div className="results-placeholder">
        <div className="placeholder-icon">
          <Sparkles size={64} style={{ strokeWidth: 1 }} />
        </div>
        <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 700 }}>
          Your generated post will appear here
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '320px', lineHeight: '1.5' }}>
          Upload an image, choose your platform, tone settings, and click "Generate Social Post" to begin!
        </p>
      </div>
    );
  }

  // 3. Tab headers list
  const tabs = [
    { id: 'main', name: 'Main Post' },
    { id: 'short', name: 'Short & Punchy' },
    { id: 'story', name: 'Story / Thread' }
  ];

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={18} style={{ color: 'var(--accent-purple)' }} /> Generated Captions
        </h3>
        {results?.isMock ? (
          <span 
            style={{ 
              fontSize: '0.75rem', 
              color: 'var(--accent-purple)', 
              fontWeight: 700, 
              background: 'rgba(224, 122, 95, 0.1)', 
              padding: '0.2rem 0.6rem', 
              borderRadius: '9999px',
              border: '1px solid rgba(224, 122, 95, 0.2)' 
            }}
          >
            ⚡ Demo Response
          </span>
        ) : (
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Info size={12} /> Feel free to edit the text directly
          </span>
        )}
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Selected Tab Content */}
      <div className="result-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', marginBottom: 0 }}>
        <div className="card-header">
          <span className="card-title">
            {activeTab === 'main' && 'Platform Optimized'}
            {activeTab === 'short' && 'Quick Copy'}
            {activeTab === 'story' && 'Storytelling Format'}
          </span>

          <div className="card-actions">
            <button
              type="button"
              className={`card-action-btn ${copiedMap[activeTab] ? 'success' : ''}`}
              onClick={() => handleCopy(activeTab)}
            >
              {copiedMap[activeTab] ? (
                <>
                  <Check size={14} /> Copied!
                </>
              ) : (
                <>
                  <Copy size={14} /> Copy Text
                </>
              )}
            </button>
          </div>
        </div>

        <textarea
          ref={textareaRef}
          className="caption-editor"
          value={editedResults[activeTab] || ''}
          onChange={(e) => handleTextChange(activeTab, e.target.value)}
          placeholder={`Enter your ${activeTab} caption text here...`}
          style={{
            overflow: 'hidden',
            resize: 'none',
            minHeight: '120px'
          }}
        />
      </div>
    </div>
  );
}
