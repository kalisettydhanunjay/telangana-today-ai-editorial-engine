import React, { useState } from 'react';
import { Settings, Key, X, Check, AlertCircle, Sparkles, Calendar } from 'lucide-react';

/**
 * Top Newsroom Header with dynamic clock, status indicator, and API key manager.
 */
export default function Header({ 
  apiKeySource, 
  onSaveKey, 
  userKey,
  isDrawerOpen,
  setIsDrawerOpen 
}) {
  const [tempKey, setTempKey] = useState(userKey || '');
  const [showSavedMsg, setShowSavedMsg] = useState(false);

  // Live date formatting
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const handleSave = (e) => {
    e.preventDefault();
    onSaveKey(tempKey);
    setShowSavedMsg(true);
    setTimeout(() => {
      setShowSavedMsg(false);
      setIsDrawerOpen(false);
    }, 1000);
  };

  const handleClear = () => {
    setTempKey('');
    onSaveKey('');
  };

  // Status indicator computed attributes
  let statusText = 'API Setup Required';
  let statusClass = 'status-missing';
  
  if (apiKeySource === 'env') {
    statusText = 'System API Connected';
    statusClass = 'status-connected';
  } else if (apiKeySource === 'user') {
    statusText = 'Browser API Active';
    statusClass = 'status-user-active';
  }


  return (
    <header className="newsroom-header">
      <div className="header-top-bar">
        <div className="bar-left">
          <span className="live-pill">LIVE DESK</span>
          <span className="live-date">
            <Calendar size={13} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            {formattedDate}
          </span>
        </div>
        <div className="bar-right">
          <div className={`status-pill ${statusClass}`}>
            <span className="status-dot"></span>
            {statusText}
          </div>
          <button 
            className="settings-toggle-btn"
            onClick={() => setIsDrawerOpen(true)}
            title="Configure Gemini API Settings"
          >
            <Settings size={18} />
            <span>API Settings</span>
          </button>
        </div>
      </div>

      <div className="header-branding-bar">
        <div className="brand-container">
          <div className="brand-logo-text">
            Telangana <span>Today</span>
          </div>
          <div className="brand-tagline">
            <Sparkles size={14} className="sparkle-icon" />
            AI NEWSROOM ENGINE
          </div>
        </div>
        <p className="brand-subtext">
          Editorial copilot for professional headline variations, Google-compliant meta tags, and summarized assets.
        </p>
      </div>

      {/* Drawer Overlay for API Settings */}
      {isDrawerOpen && (
        <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}>
          <div className="drawer-container" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="drawer-title">
                <Key size={18} className="text-crimson" />
                <h3>Gemini API Configuration</h3>
              </div>
              <button className="drawer-close" onClick={() => setIsDrawerOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="drawer-body">
              <p className="drawer-description">
                This dashboard uses <strong>gemini-2.0-flash</strong> for lightning-fast news asset generation. 
                By default, it checks your local <code>.env</code> file for <code>VITE_GEMINI_API_KEY</code>.
              </p>

              {apiKeySource === 'env' && (
                <div className="drawer-alert alert-success">
                  <Check size={18} />
                  <span>The application is connected via system environment configuration. No further action needed.</span>
                </div>
              )}

              <form onSubmit={handleSave} className="drawer-form">
                <div className="form-group">
                  <label htmlFor="api-key-input">Enter Gemini API Key (Client-Side Fallback)</label>
                  <input
                    type="password"
                    id="api-key-input"
                    className="key-input-field"
                    placeholder="AIzaSy..."
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                  />
                  <span className="input-helper">
                    Your key is stored only inside your browser's local secure storage and never transmitted elsewhere.
                  </span>
                </div>

                <div className="drawer-actions">
                  {tempKey && (
                    <button 
                      type="button" 
                      onClick={handleClear} 
                      className="btn-text btn-danger"
                    >
                      Clear Saved Key
                    </button>
                  )}
                  <button type="submit" className="btn-primary">
                    {showSavedMsg ? 'Saved!' : 'Save Key'}
                  </button>
                </div>
              </form>

              <div className="drawer-info-footer">
                <AlertCircle size={14} />
                <span>Don't have a Gemini API key? Generate one for free at <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer">Google AI Studio</a>.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
