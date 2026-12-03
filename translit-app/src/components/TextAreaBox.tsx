import React from 'react';

interface TextAreaBoxProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: '8px',
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#334155',
  },
  counter: {
    fontSize: '12px',
    color: '#94a3b8',
  },
  textarea: {
    width: '100%',
    height: '220px',
    padding: '14px',
    fontSize: '16px',
    lineHeight: 1.5,
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    resize: 'none',
    outline: 'none',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  },
  readOnlyBg: {
    backgroundColor: '#f8fafc',
    color: '#0f172a',
  },
};

export const TextAreaBox: React.FC<TextAreaBoxProps> = ({
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
}) => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.labelRow}>
        <label style={styles.label}>{label}</label>
        <span style={styles.counter}>{value.length} симв.</span>
      </div>
      <textarea
        style={{
          ...styles.textarea,
          ...(readOnly ? styles.readOnlyBg : {}),
        }}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
      />
    </div>
  );
};