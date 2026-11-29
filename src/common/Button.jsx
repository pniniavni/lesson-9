import { useSelector } from 'react-redux';

export default function Button({ hebrewText, englishText, onClick }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: theme === 'dark' ? '#222' : '#eee',
        color: theme === 'dark' ? '#fff' : '#000',
        fontSize: `${fontSize}px`,
      }}
    >
      {language === 'he' ? hebrewText : englishText}
    </button>
  );
}