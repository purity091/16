
import React from 'react';
import { SlideData } from '../types';
import LucideIcon from './LucideIcon';
import '../styles/app.css';

interface SlideCanvasProps {
  data: SlideData;
}

// 6 Beautiful modern pastel palettes for the cards
const CARD_THEMES = [
  { bg: '#F3E8FF', text: '#6B21A8' }, // Purple
  { bg: '#DCFCE7', text: '#15803D' }, // Green
  { bg: '#DBEAFE', text: '#1E40AF' }, // Blue
  { bg: '#FFEDD5', text: '#C2410C' }, // Orange
  { bg: '#FEF9C3', text: '#A16207' }, // Yellow
  { bg: '#FAE8FF', text: '#86198F' }  // Pink/Fuchsia
];

// Calculate YIQ contrast to ensure text is always readable against dynamic backgrounds
function getContrastColor(hexcolor: string) {
  const hex = hexcolor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return yiq >= 128 ? '#0B1118' : '#FFFFFF';
}

const SlideCanvas: React.FC<SlideCanvasProps> = ({ data }) => {
  const { theme } = data;

  const mainTextColor = getContrastColor(theme.background);
  const primaryContrastColor = getContrastColor(theme.primary);

  const secureImageUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('data:')) return url;
    try {
      const u = new URL(url);
      if (u.hostname.includes('unsplash.com')) u.searchParams.set('v', Date.now().toString());
      return u.toString();
    } catch {
      return url;
    }
  };

  return (
    <div
      id="infographic-slide"
      className="slide-root"
      dir="rtl"
      style={{
        fontFamily: "'IBM Plex Sans Arabic', sans-serif",
        backgroundColor: theme.primary || '#0B1118'
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: data.customCss || '' }} />

      {/* Background Overlay */}
      <div className="slide-background">
        {data.backgroundImage && (
          <img src={secureImageUrl(data.backgroundImage)} alt="Background" crossOrigin="anonymous" className="slide-bg-image" />
        )}
        <div className="slide-overlay" style={{ backgroundColor: theme.primary || '#0B1118', opacity: 0.9 }}></div>
      </div>

      {data.logoImage && (
        <div className="slide-logo-container">
          <img src={secureImageUrl(data.logoImage)} alt="Logo" crossOrigin="anonymous" className="slide-logo-image" />
        </div>
      )}

      <div className="slide-content-v3">
        {/* Points Grid at the TOP */}
        <div className="slide-points-grid-v3">
          {data.points.map((point, index) => (
            <div key={point.id} className="slide-point-item-v3">
              <div className="slide-point-icon-wrapper-v3">
                <LucideIcon name={point.icon} size={32} color="#00e5ff" />
              </div>
              <p className="slide-point-text-v3">{point.text}</p>
            </div>
          ))}
        </div>

        {/* Bottom Section: Speaker (Left) and Title (Right) */}
        <div className="slide-bottom-row-v3">
          {/* Speaker Card (Left in RTL) */}
          <div className="slide-speaker-card-v3">
            {data.speakerImage && (
              <img src={secureImageUrl(data.speakerImage)} alt="Speaker" className="slide-speaker-img-v3" crossOrigin="anonymous" />
            )}
            <div className="speaker-placeholder-tag">OFFICIAL REPRESENTATIVE</div>
          </div>

          {/* Title Section (Right in RTL) */}
          <div className="slide-title-section-v3">
            <h2 className="slide-main-title-v3">{data.mainTitle}</h2>
            <p className="slide-highlight-text-v3">{data.highlightText}</p>
            <div className="slide-divider-v3"></div>
            <div className="slide-speaker-info-v3">
              <h3 className="slide-speaker-name-v3">{data.speakerName}</h3>
              <p className="slide-speaker-title-v3">{data.speakerTitle}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="slide-footer-v3">
          <span className="footer-v3-platform">منصة المستثمر الاقتصادية</span>
          <span className="footer-v3-website">al-inverstor.com</span>
        </div>
      </div>
    </div>
  );
};

export default SlideCanvas;
