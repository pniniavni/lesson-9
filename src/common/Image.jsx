import { useSelector } from 'react-redux';

export default function Image({ src, hebrewAlt, englishAlt }) {
  const { language, theme } = useSelector((state) => state.settings);

  return (
    <img
      src={src}
      alt={language === 'he' ? hebrewAlt : englishAlt}
      style={{
        width: '200px',
        border: `4px solid ${theme === 'dark' ? '#222' : '#ccc'}`,
      }}
    />
  );
}