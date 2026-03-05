
import React from 'react';
import { ICON_MAP } from '../types';
import '../styles/app.css';

interface IconSelectorProps {
  currentIcon: string;
  onSelect: (icon: string) => void;
}

const IconSelector: React.FC<IconSelectorProps> = ({ currentIcon, onSelect }) => {
  return (
    <div className="icon-selector">
      {Object.entries(ICON_MAP).map(([key, emoji]) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          className={`icon-button ${currentIcon === key ? 'selected' : ''}`}
          title={key}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
};

export default IconSelector;
