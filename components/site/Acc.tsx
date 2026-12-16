// Sets one word of a heading in the accent face (the serif, filled with the warm gradient); the rest stays as written.
// One accent word per heading at most: DESIGN.md, "The One Lit Word Rule".
export function Acc({ text, word }: { text: string; word?: string }) {
  const i = word ? text.indexOf(word) : -1;
  if (!word || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="acc">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
/** Two-digit row number in the page's own numerals (٠١ in Arabic, 01 in English). */
export const pad = (n: number, lang: 'ar' | 'en') => {
  const s = String(n).padStart(2, '0');
  return lang === 'ar' ? s.replace(/\d/g, (d) => AR_DIGITS[Number(d)]) : s;
};
