import raw from './dawateislami.json';

export type Word = {
  index: number;
  type: string;
  word: string;
  start_ms: number;
  end_ms: number;
};

export const WORDS: Word[] = (raw as {words: Word[]}).words;

export type Page = {
  words: Word[];
  start: number; // seconds
  end: number; // seconds
};

// Group words into short subtitle pages (clause end, long gap, or 6 words).
export const buildPages = (words: Word[]): Page[] => {
  const pages: Page[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (!cur.length) return;
    pages.push({
      words: cur,
      start: cur[0].start_ms / 1000,
      end: cur[cur.length - 1].end_ms / 1000,
    });
    cur = [];
  };
  words.forEach((w, i) => {
    const prev = cur[cur.length - 1];
    if (prev && w.start_ms - prev.end_ms >= 350) flush();
    cur.push(w);
    const endsClause = /[,।!،]$/.test(w.word);
    if (endsClause || cur.length >= 6) flush();
    void i;
  });
  flush();
  return pages;
};

export const PAGES = buildPages(WORDS);

/** Start / end (seconds) of a word by its 1-based JSON index. */
export const T = (index: number): number => WORDS[index - 1].start_ms / 1000;
export const E = (index: number): number => WORDS[index - 1].end_ms / 1000;
