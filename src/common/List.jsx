import { useSelector } from 'react-redux';

export default function List({ hebrewItems, englishItems }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);
  const items = language === 'he' ? hebrewItems : englishItems;

  return (
    <ul
      style={{
        fontSize: `${fontSize}px`,
        color: theme === 'dark' ? '#fff' : '#000',
      }}
    >
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}