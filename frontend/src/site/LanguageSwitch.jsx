import React from 'react';
import { setLanguage, useLanguage } from './i18n/language';
import './languageSwitch.css';

/** English / हिंदी */
export const LanguageSwitch = () => {
  const lang = useLanguage();
  return (
    <div className="cz-lang" role="group" aria-label="Language">
      <button type="button" className={lang === 'en' ? 'on' : ''} aria-pressed={lang === 'en'} onClick={() => setLanguage('en')}>EN</button>
      <button type="button" className={lang === 'hi' ? 'on' : ''} aria-pressed={lang === 'hi'} onClick={() => setLanguage('hi')}>हिंदी</button>
    </div>
  );
};

export default LanguageSwitch;
