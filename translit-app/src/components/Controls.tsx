import React from 'react';

interface ControlsProps {
  onClear: () => void;
  disabled: boolean;
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '20px',
  },
  button: {
    padding: '10px 18px',
    fontSize: '14px',
    fontWeight: 600,
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    transition: 'opacity 0.2s, background-color 0.2s',
  },
  clearBtn: {
    backgroundColor: '#e2e8f0',
    color: '#334155',
  },
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
};

export const Controls: React.FC<ControlsProps> = ({
  onClear,
  disabled,
}) => {
  return (
    <div style={styles.container}>
      <button
        type="button"
        onClick={onClear}
        disabled={disabled}
        style={{
          ...styles.button,
          ...styles.clearBtn,
          ...(disabled ? styles.disabled : {}),
        }}
      >
        Очистити
      </button>
    </div>
  );
};