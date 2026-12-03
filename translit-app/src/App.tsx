import React from 'react';
import { Header } from './components/Header';
import { TextAreaBox } from './components/TextAreaBox';
import { Controls } from './components/Controls';
import { useTransliteration } from './hooks/useTransliteration';

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f1f5f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxSizing: 'border-box',
  },
  card: {
    width: '100%',
    maxWidth: '900px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '32px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)',
  },
  editorsRow: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
};

export const App: React.FC = () => {
  const {
    sourceText,
    setSourceText,
    transliteratedText,
    clearText,
  } = useTransliteration();

  return (
    <div style={styles.page}>
      <main style={styles.card}>
        <Header
          title="Транслітерація тексту"
          subtitle="Введіть текст українською мовою для миттєвої транслітерації латиницею"
        />

        <div style={styles.editorsRow}>
          <TextAreaBox
            label="Вихідний текст (Кирилиця)"
            value={sourceText}
            onChange={setSourceText}
            placeholder="Введіть текст тут... Наприклад: Київ, Юрій, Їжак, Згорани"
          />

          <TextAreaBox
            label="Результат (Латиниця)"
            value={transliteratedText}
            placeholder="Тут з'явиться транслітерований текст..."
            readOnly
          />
        </div>

        <Controls
          onClear={clearText}
          disabled={!sourceText}
        />
      </main>
    </div>
  );
};

export default App;