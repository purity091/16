
import React from 'react';
import { ICON_MAP } from '../types';
import LucideIcon from './LucideIcon';
import '../styles/app.css';

interface IconSelectorProps {
  currentIcon: string;
  onSelect: (icon: string) => void;
}

const IconSelector: React.FC<IconSelectorProps> = ({ currentIcon, onSelect }) => {
  return (
    <div className="icon-selector">
      {Object.keys(ICON_MAP).map((key) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          className={`icon-button ${currentIcon === key ? 'selected' : ''}`}
          title={key}
        >
          <LucideIcon name={key} size={20} />
        </button>
      ))}
    </div>
  );
};

export default IconSelector;
