
import React from 'react';
import { SlideData, ICON_MAP } from '../types';
import '../styles/app.css';

interface SlideCanvasProps {
  data: SlideData;
}

const SlideCanvas: React.FC<SlideCanvasProps> = ({ data }) => {
  const { theme } = data;

  /**
   * وظيفة لضمان أن الصور الخارجية تدعم CORS
   */
  const secureImageUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('data:')) return url;

    try {
      const u = new URL(url);
      if (u.hostname.includes('unsplash.com')) {
         u.searchParams.set('v', Date.now().toString());
      }
      return u.toString();
    } catch (e) {
      return url;
    }
  };

  return (
    <div
      id="infographic-slide"
      className="slide-root"
      style={{
        fontFamily: "'IBM Plex Sans Arabic', sans-serif",
        backgroundColor: theme.background
      }}
    >
      {/* Inject Custom CSS Scope */}
      <style dangerouslySetInnerHTML={{ __html: data.customCss || '' }} />

      {/* Background Section */}
      <div className="slide-background">
        <img
          src={secureImageUrl(data.backgroundImage)}
          alt="Background"
          crossOrigin="anonymous"
          className="slide-bg-image"
        />
        {/* Dynamic Color Overlays */}
        <div
          className="slide-overlay"
          style={{ backgroundColor: theme.primary, opacity: 0.85 }}
        ></div>
        <div
          className="slide-gradient"
          style={{ background: `linear-gradient(to bottom, transparent 20%, ${theme.primary}E6 100%)` }}
        ></div>
      </div>

      {/* Custom Logo Container */}
      {data.logoImage && (
        <div className="slide-logo-container">
          <img
            src={secureImageUrl(data.logoImage)}
            alt="Custom Logo"
            crossOrigin="anonymous"
            className="slide-logo-image"
          />
        </div>
      )}

      {/* Content Layer */}
      <div className="slide-content">

        {/* Top Info Points Grid */}
        <div className="slide-points-grid">
          {data.points.map((point) => (
            <div key={point.id} className="slide-point">
              <div
                className="slide-point-icon"
                style={{
                  backgroundColor: `${theme.primary}80`,
                  borderColor: `${theme.secondary}66`
                }}
              >
                <span className="slide-point-icon-text">{ICON_MAP[point.icon] || '📍'}</span>
              </div>
              <p
                className="slide-point-text"
                style={{ color: theme.text }}
              >
                {point.text}
              </p>
            </div>
          ))}
        </div>

        <div className="slide-spacer"></div>

        {/* Bottom Hero Section */}
        <div className="slide-bottom-section">
          <div className="slide-titles-container">
            <h2
              className="slide-headline"
              style={{ color: theme.secondary }}
            >
              {data.mainTitle}
            </h2>
            <p
              className="slide-highlight"
              style={{ color: theme.text }}
            >
              {data.highlightText}
            </p>

            <div
              className="slide-speaker-details"
              style={{ borderColor: `${theme.text}33` }}
            >
                <p className="slide-speaker-name" style={{ color: theme.text }}>{data.speakerName}</p>
                <p
                  className="slide-speaker-title"
                  style={{ color: theme.secondary }}
                >
                  {data.speakerTitle}
                </p>
            </div>
          </div>

          {/* Speaker Podium */}
          <div className="slide-speaker-image-container">
             <div
              className="slide-speaker-podium"
              style={{
                background: `linear-gradient(to top, ${theme.text}1A, ${theme.text}33)`,
                borderColor: `${theme.text}1A`
              }}
             ></div>
             <img
               src={secureImageUrl(data.speakerImage)}
               alt="Speaker"
               crossOrigin="anonymous"
               className="slide-speaker-photo"
             />
             <div className="slide-speaker-logo-box">
                <div
                  className="slide-speaker-logo-inner"
                  style={{ borderColor: `${theme.primary}1A` }}
                >
                    <span
                      className="slide-speaker-logo-text"
                      style={{ color: theme.primary }}
                    >
                      OFFICIAL REPRESENTATIVE
                    </span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Footer Area */}
      <div
        className="slide-footer-new"
        style={{ 
          backgroundColor: theme.primary,
          borderTop: `5px solid ${theme.secondary}`
        }}
      >
        <div className="slide-footer-new-inner">
          <div className="slide-footer-right">
            <span className="slide-footer-platform-name" style={{ color: theme.text }}>
              منصة المستثمر
            </span>
          </div>
          <div className="slide-footer-left">
            <span className="slide-footer-website" style={{ color: theme.secondary }}>
              al_investor.com
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideCanvas;
