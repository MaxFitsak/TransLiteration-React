import { useState, useMemo, useCallback } from 'react';
import { transliterateText } from '../utils/transliterate';

export const useTransliteration = (initialValue = '') => {
  const [sourceText, setSourceText] = useState<string>(initialValue);
  const [copied, setCopied] = useState<boolean>(false);

  const transliteratedText = useMemo(() => {
    return transliterateText(sourceText);
  }, [sourceText]);

  const clearText = useCallback(() => {
    setSourceText('');
    setCopied(false);
  }, []);

  const copyResult = useCallback(async () => {
    if (!transliteratedText) return;
    await navigator.clipboard.writeText(transliteratedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [transliteratedText]);

  return {
    sourceText,
    setSourceText,
    transliteratedText,
    clearText,
    copyResult,
    copied,
  };
};