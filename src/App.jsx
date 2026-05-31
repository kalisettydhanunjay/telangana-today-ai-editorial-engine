import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ArticleInput from './components/ArticleInput';
import OutputPanel from './components/OutputPanel';
import Toast from './components/Toast';
import { generateNewsroomAssets } from './services/geminiService';
import { Sparkles, Terminal, Cpu, AlertTriangle, Key } from 'lucide-react';

export default function App() {
  const [articleText, setArticleText] = useState('');
  const [selectedTone, setSelectedTone] = useState('standard');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedData, setGeneratedData] = useState(null);
  
  // Lifted UI drawer state & custom API key alert modal state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showKeyAlertModal, setShowKeyAlertModal] = useState(false);
  
  // API Key state and fallbacks
  const [userKey, setUserKey] = useState(() => {
    return localStorage.getItem('todaynews_gemini_key') || '';
  });
  
  // Decide which API key is active
  // Prioritize environment variable, fallback to user-entered key
  const envKey = import.meta.env.VITE_GEMINI_API_KEY || '';
  const actualKey = envKey.trim() !== '' ? envKey : userKey;
  const apiKeySource = envKey.trim() !== '' ? 'env' : (userKey.trim() !== '' ? 'user' : 'missing');

  // Toast status states
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });


  // Error boundary notifications
  const [errorNotice, setErrorNotice] = useState(null);

  const triggerToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleSaveKey = (newKey) => {
    setUserKey(newKey);
    if (newKey.trim() === '') {
      localStorage.removeItem('todaynews_gemini_key');
      triggerToast('Browser API key removed', 'info');
    } else {
      localStorage.setItem('todaynews_gemini_key', newKey);
      triggerToast('Browser API key saved locally!', 'success');
    }
  };

  const handleGenerate = async () => {
    setErrorNotice(null);

    // If key is missing, show the warning modal and block execution
    if (!actualKey || actualKey.trim() === '') {
      setShowKeyAlertModal(true);
      return;
    }

    setIsLoading(true);
    try {
      const results = await generateNewsroomAssets(articleText, actualKey, selectedTone);
      setGeneratedData(results);
      triggerToast('AI Generation Complete! 🚀', 'success');
    } catch (error) {
      console.error('Error generating assets:', error);
      setErrorNotice(error.message || 'An unexpected server error occurred. Please try again.');
      triggerToast('Generation failed.', 'error');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="newsroom-root-app">
      {/* Editorial Navigation Header */}
      <Header 
        apiKeySource={apiKeySource}
        onSaveKey={handleSaveKey}
        userKey={userKey}
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
      />

      {/* Prominent Banner Alert when API key is missing */}
      {apiKeySource === 'missing' && (
        <div className="top-api-banner-alert animate-fade-in">
          <div className="banner-alert-content">
            <span className="banner-icon">⚠️</span>
            <span><strong>Gemini API Key Required</strong> – Click <span className="banner-link" onClick={() => setIsDrawerOpen(true)}>API Settings</span> in the top-right corner to add your API key and enable AI generation.</span>
          </div>
        </div>
      )}

      {/* Main Responsive Grid Panel */}
      <main className="newsroom-grid-container">
        
        {/* Left Hand Card (Inputs & Presets) */}
        <section className="grid-left-col">
          <ArticleInput
            articleText={articleText}
            setArticleText={setArticleText}
            selectedTone={selectedTone}
            setSelectedTone={setSelectedTone}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
        </section>

        {/* Right Hand Card (AI Outputs & Verification) */}
        <section className="grid-right-col">
          {errorNotice && (
            <div className="error-panel-boundary animate-shake">
              <div className="error-header">
                <Terminal size={18} className="text-rose-500" />
                <h3>Editorial Processing Error</h3>
              </div>
              <p className="error-message">{errorNotice}</p>
              <div className="error-footer-instructions">
                <span>💡 <strong>Quick Fixes:</strong> Verify your internet connection, ensure the API key is active, or toggle your key in the <strong>API Settings</strong> panel above.</span>
              </div>
            </div>
          )}

          <OutputPanel
            data={generatedData}
            isLoading={isLoading}
            onTriggerToast={triggerToast}
            onUpdateData={setGeneratedData}
            hasApiKey={apiKeySource !== 'missing'}
            onOpenSettings={() => setIsDrawerOpen(true)}
          />
        </section>

      </main>

      {/* Modern Newsroom Footer */}
      <footer className="newsroom-footer">
        <div className="footer-content">
          <div className="footer-left">
            <Cpu size={14} className="footer-icon text-crimson" />
            <span>Telangana Today AI Co-Pilot Suite • Grade A Submission</span>
          </div>
          <div className="footer-right">
            <span>Powered by <strong>gemini-2.0-flash</strong></span>
          </div>
        </div>
      </footer>

      {/* Custom Alert Modal overlay for missing API Key */}
      {showKeyAlertModal && (
        <div className="alert-modal-overlay animate-fade-in" onClick={() => setShowKeyAlertModal(false)}>
          <div className="alert-modal-container animate-shake" onClick={(e) => e.stopPropagation()}>
            <div className="alert-modal-header">
              <div className="alert-modal-title">
                <AlertTriangle className="text-warning" size={18} />
                <h3>Gemini API Key Required</h3>
              </div>
              <button className="alert-modal-close" onClick={() => setShowKeyAlertModal(false)}>&times;</button>
            </div>
            
            <div className="alert-modal-body">
              <p className="alert-modal-message">
                To use AI-powered features, please configure your Gemini API key first.
              </p>
              
              <div className="alert-modal-steps">
                <span className="steps-title">Steps:</span>
                <ol className="steps-list">
                  <li>Click <strong>'API Settings'</strong> in the top-right corner.</li>
                  <li>Paste your Gemini API key.</li>
                  <li>Save the settings.</li>
                  <li>Try generating again.</li>
                </ol>
              </div>
            </div>
            
            <div className="alert-modal-footer">
              <button 
                type="button" 
                className="action-inline-cancel btn-large"
                onClick={() => setShowKeyAlertModal(false)}
              >
                Close
              </button>
              <button 
                type="button" 
                className="btn-primary btn-large"
                onClick={() => {
                  setShowKeyAlertModal(false);
                  setIsDrawerOpen(true);
                }}
              >
                <Key size={13} style={{ marginRight: '6px' }} />
                <span>Configure Now</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating toast notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        show={toast.show}
        onClose={() => setToast(prev => ({ ...prev, show: false }))}
      />
    </div>
  );

}
