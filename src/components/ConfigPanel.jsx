import React from 'react';
import { 
  Sparkles, 
  Briefcase, 
  Laugh, 
  Smile, 
  Palette, 
  Megaphone,
  Compass,
  FileText,
  Hash,
  SmilePlus,
  Wand2,
  Loader2,
  RotateCcw
} from 'lucide-react';

// Brand-accurate inline SVG components
const Instagram = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...props}>
    <defs>
      <linearGradient id="instagram-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f9ce34" />
        <stop offset="40%" stopColor="#ee2a7b" />
        <stop offset="100%" stopColor="#6228d7" />
      </linearGradient>
    </defs>
    <path fill="url(#instagram-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.069 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Facebook = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const Threads = (props) => (
  <svg viewBox="0 0 192 192" width="16" height="16" fill="currentColor" {...props}>
    <path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z" />
  </svg>
);

const platforms = [
  { id: 'instagram', name: 'Instagram', icon: Instagram, color: '#e1306c' },
  { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: '#0077b5' },
  { id: 'twitter', name: 'X', icon: Twitter, color: '#ffffff' },
  { id: 'facebook', name: 'Facebook', icon: Facebook, color: '#1877f2' },
  { id: 'threads', name: 'Threads', icon: Threads, color: '#ffffff' }
];

const tones = [
  { id: 'professional', name: 'Professional', icon: Briefcase, desc: 'Informative, formal, polished' },
  { id: 'creative', name: 'Creative', icon: Sparkles, desc: 'Engaging, storytelling, novel' },
  { id: 'funny', name: 'Witty / Funny', icon: Laugh, desc: 'Humorous, sharp, lighthearted' },
  { id: 'casual', name: 'Casual', icon: Smile, desc: 'Friendly, simple, approachable' },
  { id: 'aesthetic', name: 'Aesthetic', icon: Palette, desc: 'Minimalist, poetic, visual' },
  { id: 'marketing', name: 'Sales / Promo', icon: Megaphone, desc: 'Persuasive, action-focused' }
];

const lengths = [
  { id: 'short', name: 'Short', desc: '1-2 sentences' },
  { id: 'medium', name: 'Medium', desc: 'Paragraph' },
  { id: 'long', name: 'Long', desc: 'Story / Thread' }
];

export default function ConfigPanel({ 
  platform, 
  setPlatform, 
  tone, 
  setTone, 
  length,
  setLength,
  includeEmojis, 
  setIncludeEmojis, 
  includeHashtags, 
  setIncludeHashtags,
  customPrompt,
  setCustomPrompt,
  onSubmit, 
  onReset,
  isLoading, 
  hasImage 
}) {

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!hasImage || isLoading) return;
    onSubmit();
  };

  return (
    <form onSubmit={handleFormSubmit}>
      {/* Target Platform */}
      <div className="form-group">
        <label className="form-label">
          <Compass size={16} /> Target Platform
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem' }}>
          {platforms.map((p) => {
            const Icon = p.icon;
            const isActive = platform === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`option-button ${isActive ? 'brand-active' : ''}`}
                onClick={() => setPlatform(p.id)}
                title={p.name}
                aria-label={p.name}
                style={Object.assign({
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '42px',
                  padding: 0
                }, isActive ? {
                  borderColor: 'var(--accent-purple)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  boxShadow: 'none'
                } : {})}
              >
                <Icon 
                  size={18} 
                  style={{ 
                    color: p.id !== 'instagram' ? p.color : undefined, 
                    opacity: isActive ? 1 : 0.6,
                    transition: 'opacity 0.2s'
                  }} 
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Writing Tone */}
      <div className="form-group" style={{ marginTop: '1.5rem' }}>
        <label className="form-label">
          <Wand2 size={16} /> Writing Tone
        </label>
        <div className="options-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {tones.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                className={`option-button ${tone === t.id ? 'active' : ''}`}
                style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '0.6rem 0.8rem', gap: '0.2rem' }}
                onClick={() => setTone(t.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
                  <Icon size={14} /> {t.name}
                </div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                  {t.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Output Length */}
      <div className="form-group" style={{ marginTop: '1.5rem' }}>
        <label className="form-label">
          <FileText size={16} /> Caption Length
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
          {lengths.map((l) => (
            <button
              key={l.id}
              type="button"
              className={`option-button ${length === l.id ? 'active' : ''}`}
              style={{ justifyContent: 'center', textAlign: 'center', flexDirection: 'column', padding: '0.5rem' }}
              onClick={() => setLength(l.id)}
            >
              <div style={{ fontWeight: 700 }}>{l.name}</div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                {l.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
        <div className="switch-control">
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <SmilePlus size={14} /> Emojis
          </span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={includeEmojis}
              onChange={(e) => setIncludeEmojis(e.target.checked)}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="switch-control">
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Hash size={14} /> Hashtags
          </span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={includeHashtags}
              onChange={(e) => setIncludeHashtags(e.target.checked)}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* Custom instructions */}
      <div className="form-group" style={{ marginTop: '1.5rem' }}>
        <label htmlFor="customInstructions" className="form-label">
          Custom Context / Instructions (Optional)
        </label>
        <textarea
          id="customInstructions"
          className="text-input"
          style={{ width: '100%', minHeight: '70px', resize: 'vertical' }}
          placeholder="e.g. 'This is our grand opening sale, use code START20.' or 'Focus on the serene sunset vibes.'"
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
        />
      </div>

      {/* Action Buttons: Reset & Submit */}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '0 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', borderRadius: '0.75rem', height: '50px', margin: 0 }}
          onClick={onReset}
          disabled={isLoading}
          title="Reset photo and configurations"
        >
          <RotateCcw size={16} /> Reset
        </button>
        
        <button 
          type="submit" 
          className="btn-primary" 
          style={{ flex: 1, height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: 0 }}
          disabled={!hasImage || isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="spinner" size={20} style={{ marginRight: '0.5rem' }} />
              Generating...
            </>
          ) : (
            <>
              <Wand2 size={20} style={{ marginRight: '0.5rem' }} />
              Generate Post
            </>
          )}
        </button>
      </div>
    </form>
  );
}
