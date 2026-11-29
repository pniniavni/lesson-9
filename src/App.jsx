import { useSelector } from 'react-redux';
import Settings from './features/settings/Settings';
import Button from './common/Button';
import Image from './common/Image';
import List from './common/List';

export default function App() {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  return (
    <div
      dir={language === 'he' ? 'rtl' : 'ltr'}
      style={{
        minHeight: '100vh',
        padding: '20px',
        backgroundColor: theme === 'dark' ? '#111' : '#fff',
        color: theme === 'dark' ? '#fff' : '#000',
        fontSize: `${fontSize}px`,
      }}
    >
      <Settings />
      <hr />

      <Button
        hebrewText="לחצי עליי"
        englishText="Click me"
        onClick={() => alert('clicked')}
      />

      <div style={{ margin: '20px 0' }}>
        <Image
          src="https://picsum.photos/300/200"
          hebrewAlt="תמונה אקראית"
          englishAlt="Random image"
        />
      </div>

      <List
        hebrewItems={['תפוח', 'בננה', 'ענבים']}
        englishItems={['Apple', 'Banana', 'Grapes']}
      />
    </div>
  );
}