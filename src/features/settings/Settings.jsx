import { useDispatch, useSelector } from 'react-redux';
import {
  toggleLanguage,
  toggleTheme,
  setFontSize,
  resetSettings,
} from './settingsSlice';

export default function Settings() {
  const dispatch = useDispatch();
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  return (
    <div>
      <h2>{language === 'he' ? 'הגדרות' : 'Settings'}</h2>

      <div>
        <button onClick={() => dispatch(toggleLanguage())}>
          {language === 'he' ? 'החלף שפה' : 'Change language'}
        </button>
        <span> {language === 'he' ? 'עברית' : 'English'}</span>
      </div>

      <div>
        <button onClick={() => dispatch(toggleTheme())}>
          {language === 'he' ? 'החלף ערכת עיצוב' : 'Change theme'}
        </button>
        <span> {theme}</span>
      </div>

      <div>
        <label>
          {language === 'he' ? 'גודל כתב: ' : 'Font size: '}
          <input
            type="range"
            min="10"
            max="30"
            value={fontSize}
            onChange={(e) => dispatch(setFontSize(e.target.value))}
          />
        </label>
        <span> {fontSize}px</span>
      </div>

      <button onClick={() => dispatch(resetSettings())}>
        {language === 'he' ? 'איפוס הגדרות' : 'Reset settings'}
      </button>
    </div>
  );
}