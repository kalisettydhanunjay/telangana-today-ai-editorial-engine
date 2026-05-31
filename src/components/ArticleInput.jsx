import React from 'react';
import { Clipboard, Trash2, FileText, Sparkles, Send, BookOpen } from 'lucide-react';

// Pre-seeded authentic Telangana Today article presets for immediate developer/editor testing.
const ARTICLE_PRESETS = [
  {
    id: 'hyd-tech',
    title: 'Hyderabad Tech Boom',
    label: '📰 Tech Hub Growth',
    content: `Hyderabad continues to strengthen its position as India's premier technology hub, witnessing a massive 23% year-on-year growth in IT exports, which reached a record ₹2.4 lakh crore. The state's proactive industry policies and world-class infrastructure in the Hitec City and Gachibowli corridors have successfully attracted global giants including Amazon Web Services, Google, and Microsoft to expand their engineering footprints in the city. 

According to the annual IT sector report released by the IT & Industries Department, Telangana added over 1.2 lakh new technology jobs in the last financial year alone, bringing the state's total active IT workforce to nearly 9.5 lakh professionals. Industry analysts attribute this steady expansion to the state's robust talent pool emerging from regional engineering institutions, alongside a highly collaborative innovation ecosystem anchored by T-Hub, the country's largest startup incubator, and IMAGE Tower, which supports gaming and animation sectors. 

In addition to software exports, the state has recorded impressive strides in electronic manufacturing and aerospace, indicating a well-diversified industrial base. The IT Minister highlighted that the upcoming development of Phase 2 of the Hyderabad Metro Rail and new industrial corridors along outer ring roads will further decongest current IT centers and foster distributed economic growth across suburban zones, making Hyderabad highly sustainable for future expansions.`
  },
  {
    id: 'ramappa-tourism',
    title: 'Ramappa Temple Tourism',
    label: '🏛️ Heritage Tourism',
    content: `The historic Ramappa Temple in Mulugu district, a magnificent 13th-century Kakatiya-era architectural marvel and a UNESCO World Heritage site, has recorded a historic surge in domestic and international tourists. Over five lakh visitors explored the temple complex over the past six months, following massive beautification projects and enhanced transport connectivity initiated by the Telangana Tourism Development Corporation (TSTDC).

Constructed in 1213 AD by Recherla Rudra, a general under Kakatiya ruler Ganapati Deva, the temple is famous worldwide for its floating bricks, highly intricate sandstone carvings, and a massive monolithic basalt Nandi statue that faces the main sanctum. The state government has invested ₹45 crore to build premium tourist amenities, including a digital interpretation center, sound-and-light history shows, luxury cottages, and eco-friendly golf carts for elderly visitors.

Local heritage guides and hospitality businesses have reported a massive boost in the local rural economy, creating over 2,000 direct and indirect service jobs. The Tourism Minister stated that the department is collaborating with archaeological experts to organize international cultural festivals and classical dance events at the temple courtyard, establishing Mulugu as a premier global cultural destination and celebrating Telangana's rich medieval craftsmanship.`
  },
  {
    id: 'green-telangana',
    title: 'Telangana Solar Leap',
    label: '☀️ Green Energy Initiatives',
    content: `Telangana has achieved a major milestone in clean energy transition, surpassing 6.5 Gigawatts (GW) of installed solar power capacity to rank among the top solar energy producers in India. The state's innovative decentralized solar generation policy, combined with large-scale floating solar plants on multi-purpose reservoirs, has successfully reduced dependence on coal-powered thermal grids while providing reliable daytime electricity to millions of farmers.

A key highlight is the NTPC Ramagundam floating solar project, a 100 MW engineering marvel spread across 500 acres of reservoir waters. This floating facility not only generates massive amounts of clean electricity but also dramatically reduces water evaporation rates by covering reservoir surfaces, conserving precious water resources for irrigation during dry summer months.

The Telangana State Renewable Energy Development Corporation (TSREDCO) announced a new scheme to subsidize rooftop solar panels for residential blocks, educational campuses, and micro-industries, aiming to add another 1,500 Megawatts of distributed urban solar systems by 2028. State energy officials noted that the rapid solar adoption has prevented over 8.2 million tons of carbon emissions annually, accelerating Telangana's commitment to net-zero climate goals.`
  }
];

const TONE_OPTIONS = [
  { id: 'standard', name: 'Standard News', desc: 'Objective, informative & formal', icon: '📰' },
  { id: 'breaking', name: 'Breaking Alert', desc: 'Urgent, direct & action-oriented', icon: '🚨' },
  { id: 'editorial', name: 'Deep Editorial', desc: 'Authoritative, analytical & deep', icon: '✍️' },
  { id: 'seo', name: 'SEO Optimization', desc: 'Keyword dense & query matching', icon: '🔍' },
  { id: 'creative', name: 'Creative Hook', desc: 'Curiosity-inducing & narrative', icon: '✨' }
];

export default function ArticleInput({ 
  articleText, 
  setArticleText, 
  selectedTone, 
  setSelectedTone, 
  onSubmit, 
  isLoading 
}) {
  
  // Computations
  const characterCount = articleText.length;
  const wordCount = articleText.trim() === '' ? 0 : articleText.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200); // 200 wpm standard

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setArticleText(text);
      }
    } catch (err) {
      alert("Browser clipboard permissions denied. Please paste your article manually using Ctrl+V / Cmd+V.");
    }
  };

  const handlePresetSelect = (presetContent) => {
    setArticleText(presetContent);
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the workspace?")) {
      setArticleText('');
    }
  };

  return (
    <div className="input-workspace-card">
      <div className="card-header-actions">
        <div className="card-title-area">
          <FileText size={18} className="text-crimson" />
          <h2>News Article Workspace</h2>
        </div>
        <div className="presets-dropdown-container">
          <span className="preset-label">
            <BookOpen size={13} style={{ marginRight: '3px' }} />
            Load Preset:
          </span>
          <div className="presets-buttons-row">
            {ARTICLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="preset-btn"
                onClick={() => handlePresetSelect(preset.content)}
                title={`Load article: ${preset.title}`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="textarea-container">
        <textarea
          className="article-textarea"
          placeholder="Paste or type your English news article here (minimum 50 characters for high-quality insights)..."
          value={articleText}
          onChange={(e) => setArticleText(e.target.value)}
          disabled={isLoading}
        />
        
        {characterCount > 0 && (
          <button 
            type="button" 
            className="clear-text-btn" 
            onClick={handleClear}
            title="Clear workspace"
            disabled={isLoading}
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {/* Counters & Utility Bar */}
      <div className="workspace-utility-bar">
        <div className="counters-group">
          <div className="counter-item">
            <span className="counter-val">{characterCount}</span>
            <span className="counter-lbl">Characters</span>
          </div>
          <div className="counter-divider"></div>
          <div className="counter-item">
            <span className="counter-val">{wordCount}</span>
            <span className="counter-lbl">Words</span>
          </div>
          <div className="counter-divider"></div>
          <div className="counter-item" title="Based on 200 words per minute average reading speed">
            <span className="counter-val">{readingTime} min</span>
            <span className="counter-lbl">Read Time</span>
          </div>
        </div>

        <button
          type="button"
          className="paste-action-btn"
          onClick={handlePaste}
          disabled={isLoading}
          title="Paste text from clipboard"
        >
          <Clipboard size={14} />
          <span>Paste Article</span>
        </button>
      </div>

      {/* Tone Profile Selector */}
      <div className="tone-section">
        <h3 className="section-subtitle">
          <Sparkles size={14} className="sparkle-icon" />
          Select Editorial Tone Profile
        </h3>
        <p className="section-description">
          Instruct the Gemini engine to align style guidelines, keyword density, and sentence constructs to match specific publication mediums.
        </p>

        <div className="tone-grid">
          {TONE_OPTIONS.map((tone) => {
            const isSelected = selectedTone === tone.id;
            return (
              <button
                key={tone.id}
                type="button"
                className={`tone-card ${isSelected ? 'tone-selected' : ''}`}
                onClick={() => setSelectedTone(tone.id)}
                disabled={isLoading}
              >
                <div className="tone-card-header">
                  <span className="tone-emoji">{tone.icon}</span>
                  <span className="tone-name">{tone.name}</span>
                </div>
                <p className="tone-desc">{tone.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Core Action Submit Button */}
      <button
        type="button"
        className={`generate-submit-btn ${isLoading ? 'btn-submitting' : ''}`}
        onClick={onSubmit}
        disabled={isLoading || characterCount < 50}
      >
        {isLoading ? (
          <div className="spinner-wrapper">
            <span className="spinner-loader"></span>
            <span>Running Digital Copilot...</span>
          </div>
        ) : (
          <div className="btn-inner-content">
            <Send size={16} />
            <span>Generate Headlines & SEO Suite</span>
          </div>
        )}
      </button>

      {characterCount < 50 && (
        <p className="submit-warning-text">
          * Please enter at least 50 characters to activate AI generation.
        </p>
      )}
    </div>
  );
}
