import React, { useEffect } from 'react';
import { Check, Info } from 'lucide-react';

/**
 * Premium floating toast notification.
 * 
 * @param {object} props
 * @param {string} props.message - Message to display.
 * @param {string} props.type - Toast type: 'success' | 'info' | 'error'.
 * @param {boolean} props.show - Controls visibility.
 * @param {function} props.onClose - Triggered when toast closes.
 */
export default function Toast({ message, type = 'success', show, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const iconMap = {
    success: <Check size={18} className="toast-icon-svg text-emerald-400" />,
    info: <Info size={18} className="toast-icon-svg text-cyan-400" />,
    error: <span className="toast-icon-svg text-rose-400 font-bold">!</span>
  };

  return (
    <div className={`toast-container toast-${type}`}>
      <div className="toast-content">
        <span className="toast-icon">
          {iconMap[type]}
        </span>
        <p className="toast-text">{message}</p>
      </div>
    </div>
  );
}
