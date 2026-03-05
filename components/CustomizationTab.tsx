
import React from 'react';
import { RotateCcw, Code } from 'lucide-react';
import '../styles/app.css';

interface CustomizationTabProps {
  css: string;
  onChange: (newCss: string) => void;
}

const SNIPPETS = [
  { 
    label: '+ ذهبي فاخر', 
    css: `.poster-headline { 
  background: linear-gradient(to bottom, #FFD700 0%, #B8860B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
}` 
  },
  { 
    label: '+ حاوية زجاجية', 
    css: `.poster-point-icon {
  background: rgba(255, 255, 255, 0.1) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.poster-point-text {
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}` 
  },
  { 
    label: '+ عنوان مفرغ', 
    css: `.poster-headline {
  color: transparent !important;
  -webkit-text-stroke: 2px #FFD700;
  text-shadow: none !important;
}` 
  },
  { 
    label: '+ بدون نقش', 
    css: `.poster-footer-pattern {
  display: none !important;
}` 
  },
  { 
    label: '+ تدرج ريترو', 
    css: `.poster-overlay {
  background: linear-gradient(45deg, #004d26 0%, #006C35 100%) !important;
  opacity: 0.9 !important;
}` 
  },
  { 
    label: '+ صورة دائرية', 
    css: `.poster-speaker-podium {
  border-radius: 50% 50% 0 0 !important;
}` 
  },
];

const CustomizationTab: React.FC<CustomizationTabProps> = ({ css, onChange }) => {
  const addSnippet = (snippetCss: string) => {
    onChange((css + '\n' + snippetCss).trim());
  };

  const handleReset = () => {
    onChange('');
  };

  return (
    <div className="css-editor-section">
      <section>
        <h3 className="css-snippets-title">قوالب جاهزة (SNIPPETS)</h3>
        <div className="css-snippets-grid">
          {SNIPPETS.map((snippet) => (
            <button
              key={snippet.label}
              onClick={() => addSnippet(snippet.css)}
              className="css-snippet-button"
            >
              {snippet.label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="css-editor-title">
          <h3>محرر CSS المتقدم</h3>
          <span className="css-editor-hint">Classes: .slide-root, .slide-headline...</span>
        </div>

        <div className="css-editor-wrapper">
          <textarea
            value={css}
            onChange={(e) => onChange(e.target.value)}
            className="css-editor"
            placeholder="... هنا لتخصيص التصميم CSS اكتب كود"
            dir="ltr"
          />
          <div className="css-editor-icon">
            <Code size={16} />
          </div>
        </div>
      </section>

      <button
        onClick={handleReset}
        className="css-reset-button"
      >
        <RotateCcw className="css-reset-icon" size={18} /> إعادة تعيين CSS
      </button>
    </div>
  );
};

export default CustomizationTab;