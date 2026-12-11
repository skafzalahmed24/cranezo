import React from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGES, setLanguage, useLanguage } from './i18n/language';
import './languageSwitch.css';

/** Language picker of the public website */
export const LanguageSwitch = () => {
  const lang = useLanguage();
  return (
    <label className="cz-lang">
      <Globe size={14} aria-hidden="true" />
      <select aria-label="Language" value={lang} onChange={(e) => setLanguage(e.target.value)}>
        {LANGUAGES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
      </select>
    </label>
  );
};

export default LanguageSwitch;
