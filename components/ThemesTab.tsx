
import React from 'react';
import { ThemeConfig, PRESET_THEMES } from '../types';
import '../styles/app.css';

interface ThemesTabProps {
  currentTheme: ThemeConfig;
  onThemeChange: (theme: ThemeConfig) => void;
}

const ThemesTab: React.FC<ThemesTabProps> = ({ currentTheme, onThemeChange }) => {
  const updateColor = (key: keyof ThemeConfig, value: string) => {
    onThemeChange({ ...currentTheme, [key]: value });
  };

  return (
    <div className="themes-section">
      {/* الثيمات الجاهزة */}
      <section>
        <h3 className="css-snippets-title">الثيمات الجاهزة</h3>
        <div className="themes-grid">
          {Object.entries(PRESET_THEMES).map(([name, theme]) => {
            const isSelected = currentTheme.primary === theme.primary && currentTheme.secondary === theme.secondary;
            return (
              <button
                key={name}
                onClick={() => onThemeChange(theme)}
                className={`theme-card ${
                  isSelected ? 'selected' : ''
                }`}
              >
                <div className="theme-card-header">
                  <span className="theme-card-name">{name}</span>
                  <div className="theme-card-colors">
                    <div className="theme-card-color-dot" style={{ backgroundColor: theme.secondary }} />
                    <div className="theme-card-color-dot" style={{ backgroundColor: theme.primary }} />
                  </div>
                </div>
                <div className="theme-card-preview">
                  <div className="theme-card-preview-bar" style={{ width: '40%', backgroundColor: theme.secondary }} />
                  <div className="theme-card-preview-fill" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* تخصيص الألوان */}
      <section className="colors-section">
        <h3 className="css-snippets-title">تخصيص الألوان</h3>
        <div className="colors-grid">
          <div className="color-input-group">
            <label className="color-input-label">الأساسي</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                value={currentTheme.primary}
                onChange={(e) => updateColor('primary', e.target.value)}
                className="color-picker"
              />
              <span className="color-value">{currentTheme.primary}</span>
            </div>
          </div>

          <div className="color-input-group">
            <label className="color-input-label">الثانوي</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                value={currentTheme.secondary}
                onChange={(e) => updateColor('secondary', e.target.value)}
                className="color-picker"
              />
              <span className="color-value">{currentTheme.secondary}</span>
            </div>
          </div>

          <div className="color-input-group">
            <label className="color-input-label">الخلفية</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                value={currentTheme.background}
                onChange={(e) => updateColor('background', e.target.value)}
                className="color-picker"
              />
              <span className="color-value">{currentTheme.background}</span>
            </div>
          </div>

          <div className="color-input-group">
            <label className="color-input-label">النصوص</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                value={currentTheme.text}
                onChange={(e) => updateColor('text', e.target.value)}
                className="color-picker"
              />
              <span className="color-value">{currentTheme.text}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ThemesTab;
