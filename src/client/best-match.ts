/** Lowercase and without accents, so nobody has to type them to be understood. */
const foldText = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Something that a text can be about. */
export interface Subject<Id> {
  id: Id;
  name: string;
  /** The words that are about it, which it can share with others. */
  words: string;
  /** The words that it stands for before any other subject. */
  firstWords: string;
}

export interface Match<Id> {
  id: Id;
  /** Whether it is clearly the one, and not only related by a common word. */
  isSure: boolean;
}

interface BestMatchParams<Id> {
  text: string;
  subjects: Subject<Id>[];
  /** The words that say nothing about a subject, such as articles. */
  fillerWords: string;
}

/** Words that share this many first letters are taken for forms of the same one, such as read and reading. */
const STEM_LENGTH = 4;
/** How many letters can follow the ones that two forms share. */
const LONGEST_ENDING = 3;
/** What another form of a word is worth. */
const STEM_RATIO = 0.6;

const FIRST_WORD_WEIGHT = 3;
const NAME_WEIGHT = 3;
const WORD_WEIGHT = 2;
/** What a word loses for each one before it: what a text is about tends to come first. */
const ORDER_PENALTY = 0.05;
const LARGEST_PENALTY = 0.3;
/** A match is sure from here on: a word of its own, or several that agree. */
const SURE_SCORE = 1.2;

const wordsOf = (text: string): string[] => foldText(text).match(/[\p{L}\p{N}]+/gu) ?? [];

const sharedLength = (first: string, second: string) => {
  let length = 0;
  while (length < first.length && first[length] === second[length]) length += 1;
  return length;
};

const similarity = (first: string, second: string) => {
  if (first === second) return 1;
  const shared = sharedLength(first, second);
  const ending = Math.max(first.length, second.length) - shared;
  return shared >= STEM_LENGTH && ending <= LONGEST_ENDING ? STEM_RATIO : 0;
};

const mostSimilar = (word: string, text: string) =>
  Math.max(0, ...wordsOf(text).map((candidate) => similarity(word, candidate)));

/** How much each subject has to do with a word. One that many share, such as drink, is worth less than guitar. */
const scoresOf = <Id>(word: string, subjects: Subject<Id>[]) => {
  const related = subjects.map(({ name, words }) =>
    Math.max(mostSimilar(word, name) * NAME_WEIGHT, mostSimilar(word, words) * WORD_WEIGHT),
  );
  const sharedBy = Math.max(1, related.filter((score) => score > 0).length);
  return subjects.map(({ firstWords }, index) =>
    Math.max(mostSimilar(word, firstWords) * FIRST_WORD_WEIGHT, (related[index] ?? 0) / sharedBy),
  );
};

/** Finds the subject that a text is about, from the words that it has in common with each one. */
export const bestMatch = <Id>({
  text,
  subjects,
  fillerWords,
}: BestMatchParams<Id>): Match<Id> | null => {
  const fillers = wordsOf(fillerWords);
  const words = wordsOf(text).filter((word) => !fillers.includes(word));
  const totals = subjects.map(() => 0);

  for (const [position, word] of [...new Set(words)].entries()) {
    const weight = 1 - Math.min(LARGEST_PENALTY, position * ORDER_PENALTY);
    for (const [index, score] of scoresOf(word, subjects).entries()) {
      totals[index] = (totals[index] ?? 0) + score * weight;
    }
  }

  const total = Math.max(0, ...totals);
  const top = subjects[totals.indexOf(total)];
  if (top === undefined || total === 0) return null;
  return { id: top.id, isSure: total >= SURE_SCORE };
};
