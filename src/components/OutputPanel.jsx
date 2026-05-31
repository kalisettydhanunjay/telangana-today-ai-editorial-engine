import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Copy, 
  Edit3, 
  Check, 
  ListTodo, 
  Tags, 
  Search, 
  Newspaper, 
  FileCheck,
  CheckSquare,
  Square,
  Settings
} from 'lucide-react';

/**
 * Editorial insights panel that renders generated copy and enables live editing/testing.
 */
export default function OutputPanel({ 
  data, 
  isLoading, 
  onTriggerToast,
  onUpdateData,
  hasApiKey,
  onOpenSettings
}) {

  const [activeTab, setActiveTab] = useState('headlines');
  const [editingField, setEditingField] = useState(null); // { type: 'headlines' | 'seoTitles' | ..., index: number | null }
  const [editValue, setEditValue] = useState('');
  const [tickerMessage, setTickerMessage] = useState('Initiating AI Newsroom Engine...');
  const [checkedPoints, setCheckedPoints] = useState({});

  // Loading ticker messages to simulate heavy-duty editorial processing
  const TICKER_LOGS = [
    '📥 Ingesting editorial workspace contents...',
    '🧠 Compressing semantic nodes & structures...',
    '✍️ Drafting five publication-grade headlines...',
    '🔍 Formulating high-intent SEO titles...',
    '📏 Testing Google-compliance character densities...',
    '💡 Distilling core facts & key points...',
    '🔖 Generating contextual keywords & tag clouds...',
    '🚀 finalising publication-ready assets...'
  ];

  useEffect(() => {
    if (isLoading) {
      let index = 0;
      setTickerMessage(TICKER_LOGS[0]);
      const interval = setInterval(() => {
        index = (index + 1) % TICKER_LOGS.length;
        setTickerMessage(TICKER_LOGS[index]);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  // Reset checked points when new data arrives
  useEffect(() => {
    if (data) {
      setCheckedPoints({});
    }
  }, [data]);

  const copyToClipboard = (text, message = 'Copied to clipboard!') => {
    navigator.clipboard.writeText(text);
    onTriggerToast(message, 'success');
  };

  // In-place editing actions
  const startEditing = (type, index, currentValue) => {
    setEditingField({ type, index });
    setEditValue(currentValue);
  };

  const saveEdit = () => {
    if (!editingField || !data) return;

    const { type, index } = editingField;
    const updatedData = { ...data };

    if (index === null) {
      // Single value fields (e.g. summary)
      updatedData[type] = editValue;
    } else {
      // Array fields (headlines, seoTitles, metaDescriptions)
      if (type === 'headlines') {
        updatedData.headlines[index].text = editValue;
      } else {
        updatedData[type][index] = editValue;
      }
    }

    onUpdateData(updatedData);
    setEditingField(null);
    onTriggerToast('Asset updated successfully!', 'info');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      saveEdit();
    } else if (e.key === 'Escape') {
      setEditingField(null);
    }
  };

  const toggleFactCheck = (index) => {
    setCheckedPoints(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // ----------------------------------------------------
  // Google SEO Compliance Validators
  // ----------------------------------------------------
  const getSEOProgressDetails = (text, type) => {
    const len = text.length;
    let minIdeal = 50;
    let maxIdeal = 60;
    let boundaryMax = 70;

    if (type === 'meta') {
      minIdeal = 140;
      maxIdeal = 160;
      boundaryMax = 180;
    }

    // Percentage of ideal max
    const percentage = Math.min((len / boundaryMax) * 100, 100);

    // Calculate rating and color
    let statusColor = 'status-danger';
    let statusLabel = 'Too Short';

    if (len >= minIdeal && len <= maxIdeal) {
      statusColor = 'status-success';
      statusLabel = 'Perfect Length';
    } else if ((len >= minIdeal - 10 && len < minIdeal) || (len > maxIdeal && len <= boundaryMax)) {
      statusColor = 'status-warning';
      statusLabel = 'Acceptable';
    } else if (len > boundaryMax) {
      statusColor = 'status-danger';
      statusLabel = 'Too Long (Truncated by Google)';
    }

    return { percentage, statusColor, statusLabel, length: len };
  };

  // ----------------------------------------------------
  // Sub-Renderers
  // ----------------------------------------------------

  // Placeholder screen when no generation has run yet
  if (!data && !isLoading) {
    return (
      <div className="output-board empty-output-state">
        <div className="empty-branding-logo">TT</div>
        <div className="empty-graphic-ring">
          <Sparkles className="sparkle-spinning text-crimson" size={32} />
        </div>
        <h3 className="empty-title">Ready to Generate Content</h3>
        <p className="empty-description">
          {hasApiKey 
            ? "Enter news content in the workspace panel and click Generate. The editorial engine will assemble headlines, meta elements, search-optimized tags, and summary points instantly."
            : "API key not configured. Open API Settings to get started."}
        </p>
        {!hasApiKey && (
          <button 
            type="button" 
            className="btn-primary open-settings-cta-btn animate-pulse-amber"
            onClick={onOpenSettings}
            style={{ 
              marginTop: '6px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '8px',
              fontWeight: '600',
              fontFamily: 'var(--font-heading)'
            }}
          >
            <Settings size={14} />
            <span>Open API Settings</span>
          </button>
        )}
        <div className="empty-features-badges" style={{ marginTop: hasApiKey ? '0px' : '10px' }}>
          <span className="empty-badge">⚡ gemini-2.0-flash</span>
          <span className="empty-badge">📏 Google Length Meters</span>
          <span className="empty-badge">✍️ Live In-Place Editing</span>
        </div>
      </div>
    );
  }


  // Loading/Skeleton screen
  if (isLoading) {
    return (
      <div className="output-board loading-output-state">
        <div className="loading-card">
          <div className="skeleton-header">
            <div className="skeleton-title"></div>
            <div className="skeleton-pill"></div>
          </div>
          
          <div className="simulation-logs-console">
            <span className="console-prompt">admin@todaynews:~$</span>
            <span className="console-text">{tickerMessage}</span>
            <div className="console-cursor"></div>
          </div>

          <div className="skeleton-body">
            <div className="skeleton-line-long"></div>
            <div className="skeleton-line-medium"></div>
            <div className="skeleton-line-short"></div>
            <div className="skeleton-line-long" style={{ marginTop: '24px' }}></div>
            <div className="skeleton-line-medium"></div>
          </div>
        </div>
      </div>
    );
  }

  // Success/Render state
  return (
    <div className="output-board data-output-state">
      {/* Segmented Navigation Tabs */}
      <div className="output-tabs-header">
        <button
          type="button"
          className={`tab-toggle-btn ${activeTab === 'headlines' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('headlines')}
        >
          <Newspaper size={15} />
          <span>Headlines</span>
        </button>
        <button
          type="button"
          className={`tab-toggle-btn ${activeTab === 'seo' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('seo')}
        >
          <Search size={15} />
          <span>SEO Suite</span>
        </button>
        <button
          type="button"
          className={`tab-toggle-btn ${activeTab === 'summary' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          <ListTodo size={15} />
          <span>Summary & Facts</span>
        </button>
        <button
          type="button"
          className={`tab-toggle-btn ${activeTab === 'keywords' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('keywords')}
        >
          <Tags size={15} />
          <span>Keywords</span>
        </button>
      </div>

      <div className="tab-content-container">
        
        {/* ================================================= */}
        {/* TAB 1: HEADLINES                                  */}
        {/* ================================================= */}
        {activeTab === 'headlines' && (
          <div className="tab-pane active-pane animate-fade-in">
            <div className="pane-intro">
              <h3>Editorial Headline Variations</h3>
              <p>Five high-impact variations tailored to different distribution channels. Double-click or click edit to adapt.</p>
            </div>

            <div className="headlines-stack">
              {data.headlines.map((headline, idx) => {
                const isEditing = editingField?.type === 'headlines' && editingField?.index === idx;

                return (
                  <div key={idx} className="headline-variant-card">
                    <div className="card-top-header">
                      <span className={`category-tag tag-${headline.category.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                        {headline.category}
                      </span>
                      <div className="card-actions">
                        {isEditing ? (
                          <>
                            <button onClick={saveEdit} className="action-inline-save" title="Save changes (Ctrl+Enter)">
                              Save
                            </button>
                            <button onClick={() => setEditingField(null)} className="action-inline-cancel">
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button 
                              onClick={() => startEditing('headlines', idx, headline.text)} 
                              className="action-icon-btn" 
                              title="Edit inline"
                            >
                              <Edit3 size={13} />
                            </button>
                            <button 
                              onClick={() => copyToClipboard(headline.text, `Copied headline (${headline.category})`)} 
                              className="action-icon-btn copy-btn"
                              title="Copy to clipboard"
                            >
                              <Copy size={13} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {isEditing ? (
                      <textarea
                        className="inline-edit-textarea"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        autoFocus
                      />
                    ) : (
                      <p 
                        className="headline-card-text"
                        onDoubleClick={() => startEditing('headlines', idx, headline.text)}
                        title="Double-click to edit inline"
                      >
                        {headline.text}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================= */}
        {/* TAB 2: SEO SUITE                                  */}
        {/* ================================================= */}
        {activeTab === 'seo' && (
          <div className="tab-pane active-pane animate-fade-in">
            
            {/* SEO Titles Section */}
            <div className="seo-section-block">
              <div className="pane-intro">
                <h3>Google Search Titles (ideal 50-60 characters)</h3>
                <p>Ensures structural keyword priority and prevents search result clipping on Google desktop & mobile.</p>
              </div>

              <div className="seo-stack">
                {data.seoTitles.map((title, idx) => {
                  const isEditing = editingField?.type === 'seoTitles' && editingField?.index === idx;
                  const { percentage, statusColor, statusLabel, length } = getSEOProgressDetails(
                    isEditing ? editValue : title, 
                    'title'
                  );

                  return (
                    <div key={idx} className="seo-item-card">
                      <div className="seo-card-header">
                        <span className="seo-card-index">Title Variation #{idx + 1}</span>
                        <div className="seo-compliance-indicators">
                          <span className={`compliance-badge ${statusColor}`}>{statusLabel}</span>
                          <span className="compliance-char-counter">{length} Chars</span>
                        </div>
                        <div className="card-actions">
                          {isEditing ? (
                            <>
                              <button onClick={saveEdit} className="action-inline-save">Save</button>
                              <button onClick={() => setEditingField(null)} className="action-inline-cancel">Cancel</button>
                            </>
                          ) : (
                            <>
                              <button 
                                onClick={() => startEditing('seoTitles', idx, title)} 
                                className="action-icon-btn" 
                                title="Edit inline"
                              >
                                <Edit3 size={13} />
                              </button>
                              <button 
                                onClick={() => copyToClipboard(title, `Copied SEO Title #${idx + 1}`)} 
                                className="action-icon-btn"
                                title="Copy to clipboard"
                              >
                                <Copy size={13} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {isEditing ? (
                        <input
                          type="text"
                          className="inline-edit-input"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={handleKeyDown}
                          autoFocus
                        />
                      ) : (
                        <p 
                          className="seo-card-text font-bold"
                          onDoubleClick={() => startEditing('seoTitles', idx, title)}
                        >
                          {title}
                        </p>
                      )}

                      {/* Animated compliance progress meter */}
                      <div className="seo-meter-track">
                        <div 
                          className={`seo-meter-fill ${statusColor}-bg`} 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="seo-divider-line"></div>

            {/* SEO Meta Descriptions Section */}
            <div className="seo-section-block" style={{ marginTop: '24px' }}>
              <div className="pane-intro">
                <h3>Google Meta Descriptions (ideal 140-160 characters)</h3>
                <p>Compelling snippet summaries rich in actionable verbs and topic entities, optimizing click-through rates.</p>
              </div>

              <div className="seo-stack">
                {data.metaDescriptions.map((desc, idx) => {
                  const isEditing = editingField?.type === 'metaDescriptions' && editingField?.index === idx;
                  const { percentage, statusColor, statusLabel, length } = getSEOProgressDetails(
                    isEditing ? editValue : desc, 
                    'meta'
                  );

                  return (
                    <div key={idx} className="seo-item-card">
                      <div className="seo-card-header">
                        <span className="seo-card-index">Description #{idx + 1}</span>
                        <div className="seo-compliance-indicators">
                          <span className={`compliance-badge ${statusColor}`}>{statusLabel}</span>
                          <span className="compliance-char-counter">{length} Chars</span>
                        </div>
                        <div className="card-actions">
                          {isEditing ? (
                            <>
                              <button onClick={saveEdit} className="action-inline-save">Save</button>
                              <button onClick={() => setEditingField(null)} className="action-inline-cancel">Cancel</button>
                            </>
                          ) : (
                            <>
                              <button 
                                onClick={() => startEditing('metaDescriptions', idx, desc)} 
                                className="action-icon-btn" 
                                title="Edit inline"
                              >
                                <Edit3 size={13} />
                              </button>
                              <button 
                                onClick={() => copyToClipboard(desc, `Copied Meta Description #${idx + 1}`)} 
                                className="action-icon-btn"
                                title="Copy to clipboard"
                              >
                                <Copy size={13} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {isEditing ? (
                        <textarea
                          className="inline-edit-textarea"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={handleKeyDown}
                          autoFocus
                        />
                      ) : (
                        <p 
                          className="seo-card-text"
                          onDoubleClick={() => startEditing('metaDescriptions', idx, desc)}
                        >
                          {desc}
                        </p>
                      )}

                      {/* Animated compliance progress meter */}
                      <div className="seo-meter-track">
                        <div 
                          className={`seo-meter-fill ${statusColor}-bg`} 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ================================================= */}
        {/* TAB 3: SUMMARY & FACTS                             */}
        {/* ================================================= */}
        {activeTab === 'summary' && (
          <div className="tab-pane active-pane animate-fade-in">
            
            {/* Summary Block */}
            <div className="summary-block-card">
              <div className="pane-intro-inline">
                <div className="pane-header-left">
                  <FileCheck size={16} className="text-crimson" />
                  <h3>Executive Summary Draft</h3>
                </div>
                <div className="card-actions">
                  {editingField?.type === 'summary' ? (
                    <>
                      <button onClick={saveEdit} className="action-inline-save">Save</button>
                      <button onClick={() => setEditingField(null)} className="action-inline-cancel">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => startEditing('summary', null, data.summary)} 
                        className="action-icon-btn"
                        title="Edit summary"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button 
                        onClick={() => copyToClipboard(data.summary, 'Copied executive summary')} 
                        className="action-icon-btn"
                        title="Copy summary"
                      >
                        <Copy size={13} />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {editingField?.type === 'summary' ? (
                <textarea
                  className="inline-edit-textarea summary-text-field"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                />
              ) : (
                <p 
                  className="summary-text"
                  onDoubleClick={() => startEditing('summary', null, data.summary)}
                >
                  {data.summary}
                </p>
              )}
            </div>

            {/* Fact Check Bullet Checklist */}
            <div className="fact-checklist-block" style={{ marginTop: '24px' }}>
              <div className="pane-intro">
                <h3>Fact-Check Verification Checklist</h3>
                <p>Interactive bullet highlights covering core news. Click items to check them off as you proofread facts.</p>
              </div>

              <div className="checklist-stack">
                {data.keyPoints.map((point, idx) => {
                  const isChecked = !!checkedPoints[idx];
                  return (
                    <div 
                      key={idx} 
                      className={`checklist-item-card ${isChecked ? 'item-checked' : ''}`}
                      onClick={() => toggleFactCheck(idx)}
                    >
                      <button type="button" className="checkbox-toggle-btn">
                        {isChecked ? (
                          <CheckSquare size={18} className="text-crimson" />
                        ) : (
                          <Square size={18} className="text-gray" />
                        )}
                      </button>
                      <span className="checklist-text">{point}</span>
                    </div>
                  );
                })}
              </div>

              <div className="checklist-footer-actions">
                <button
                  type="button"
                  className="btn-outline-action"
                  onClick={() => {
                    const bulletsText = data.keyPoints.map(p => `• ${p}`).join('\n');
                    copyToClipboard(bulletsText, 'Copied all fact bullets!');
                  }}
                >
                  <Copy size={13} style={{ marginRight: '6px' }} />
                  <span>Copy Bullet Highlights List</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ================================================= */}
        {/* TAB 4: KEYWORDS & TAGS                            */}
        {/* ================================================= */}
        {activeTab === 'keywords' && (
          <div className="tab-pane active-pane animate-fade-in">
            <div className="pane-intro">
              <h3>Generated Meta Keywords & Entity Tags</h3>
              <p>Crucial topics and search keys parsed from the text. Great for internal tagging and tag clouds.</p>
            </div>

            <div className="keywords-chip-container">
              {data.keywords.map((word, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="keyword-chip"
                  onClick={() => copyToClipboard(word, `Copied keyword "${word}"`)}
                  title="Click to copy individual tag"
                >
                  <span>#{word}</span>
                  <Copy size={11} className="chip-copy-icon" />
                </button>
              ))}
            </div>

            <div className="keywords-footer-actions" style={{ marginTop: '24px' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  const listStr = data.keywords.join(', ');
                  copyToClipboard(listStr, 'Copied tags as comma-separated list');
                }}
              >
                <Copy size={14} style={{ marginRight: '8px' }} />
                <span>Copy Comma-Separated Tag List</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
