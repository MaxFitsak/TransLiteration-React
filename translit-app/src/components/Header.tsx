import React from 'react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    textAlign: 'center',
    marginBottom: '24px',
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '28px',
    fontWeight: 700,
    color: '#1e293b',
  },
  subtitle: {
    margin: 0,
    fontSize: '15px',
    color: '#64748b',
  },
};

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.subtitle}>{subtitle}</p>
    </header>
  );
};