import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  language: 'he',   // 'he' | 'en'
  theme: 'light',   // 'light' | 'dark'
  fontSize: 16,     // 10-30
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleLanguage(state) {
      state.language = state.language === 'he' ? 'en' : 'he';
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setFontSize(state, action) {
      const size = Number(action.payload);
      state.fontSize = Math.min(30, Math.max(10, size));
    },
    resetSettings() {
      return initialState;
    },
  },
});

export const { toggleLanguage, toggleTheme, setFontSize, resetSettings } =
  settingsSlice.actions;

export default settingsSlice.reducer;