import React from 'react';
import { Check } from 'lucide-react';

interface LogoSelectorProps {
  selectedLogo: string | undefined;
  onSelect: (logoUrl: string) => void;
}

const LOGOS = [
  { id: 'logo-1', name: 'الشعار 1', url: '/logooo/logo-1.png' },
  { id: 'logo-2', name: 'الشعار 2', url: '/logooo/logo-2.png' },
  { id: 'logo-3', name: 'الشعار 3', url: '/logooo/logo-3.png' },
  { id: 'logo-4', name: 'الشعار 4', url: '/logooo/logo-4.png' },
];

const LogoSelector: React.FC<LogoSelectorProps> = ({ selectedLogo, onSelect }) => {
  return (
    <div className="logo-selector">
      <div className="logo-selector-grid">
        {LOGOS.map((logo) => {
          const isSelected = selectedLogo === logo.url;
          return (
            <button
              key={logo.id}
              className={`logo-option ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(logo.url)}
              type="button"
            >
              <div className="logo-option-inner">
                <img src={logo.url} alt={logo.name} className="logo-option-image" />
                <span className="logo-option-name">{logo.name}</span>
              </div>
              {isSelected && (
                <div className="logo-check">
                  <Check size={16} />
                </div>
              )}
            </button>
          );
        })}
      </div>
      {selectedLogo && (
        <button
          className="logo-clear-button"
          onClick={() => onSelect('')}
          type="button"
        >
          إزالة الشعار المحدد
        </button>
      )}
    </div>
  );
};

export default LogoSelector;
