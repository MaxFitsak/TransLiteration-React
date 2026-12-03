const FIRST_LETTER_MAP: Record<string, string> = {
  Є: 'Ye', є: 'ye',
  Ї: 'Yi', ї: 'yi',
  Й: 'Y',  й: 'y',
  Ю: 'Yu', ю: 'yu',
  Я: 'Ya', я: 'ya',
};

const MAIN_MAP: Record<string, string> = {
  А: 'A', а: 'a',
  Б: 'B', б: 'b',
  В: 'V', в: 'v',
  Г: 'H', г: 'h',
  Ґ: 'G', ґ: 'g',
  Д: 'D', д: 'd',
  Е: 'E', е: 'e',
  Є: 'Ie', є: 'ie',
  Ж: 'Zh', ж: 'zh',
  З: 'Z', з: 'z',
  И: 'Y', и: 'y',
  І: 'I', і: 'i',
  Ї: 'I', ї: 'i',
  Й: 'I', й: 'i',
  К: 'K', к: 'k',
  Л: 'L', л: 'l',
  М: 'M', м: 'm',
  Н: 'N', н: 'n',
  О: 'O', о: 'o',
  П: 'P', п: 'p',
  Р: 'R', р: 'r',
  С: 'S', с: 's',
  Т: 'T', т: 't',
  У: 'U', у: 'u',
  Ф: 'F', ф: 'f',
  Х: 'Kh', х: 'kh',
  Ц: 'Ts', ц: 'ts',
  Ч: 'Ch', ч: 'ch',
  Ш: 'Sh', ш: 'sh',
  Щ: 'Shch', щ: 'shch',
  Ю: 'Iu', ю: 'iu',
  Я: 'Ia', я: 'ia',
  Ь: '', ь: '',
  "'": '', '’': '',
};

export const transliterateText = (text: string): string => {
  const processed = text.replace(/Зг/g, 'Zgh').replace(/зг/g, 'zgh');

  return processed.replace(/[А-Яа-яІіЇїЄєҐґ'’]/g, (char, index, fullStr) => {
    const prevChar = index > 0 ? fullStr[index - 1] : '';
    const isStartOfWord = index === 0 || !/[А-Яа-яІіЇїЄєҐґ'’]/.test(prevChar);

    if (isStartOfWord && FIRST_LETTER_MAP[char]) {
      return FIRST_LETTER_MAP[char];
    }

    return MAIN_MAP[char] ?? char;
  });
};