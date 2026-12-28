/** Each word stands on its own, so a sentence can be printed word by word. */
const words = (sentence: string) =>
  sentence
    .split(' ')
    .map((word, index) => `<span class="word" style="--word:${index}">${word}</span>`)
    .join(' ');

interface PrintedParams {
  tag: 'h1' | 'h2' | 'h3' | 'blockquote';
  sentence: string;
  className: string;
  /** The place of a step, when it is one. */
  number?: number;
}

/** A sentence that is printed when somebody gets to it. A screen reader says it whole, and not in pieces. */
export const printed = ({ tag, sentence, className, number }: PrintedParams) => {
  const open = `<${tag} class="${className}" data-lands`;
  if (number === undefined) {
    return `${open} aria-label="${sentence}"><span aria-hidden="true">${words(sentence)}</span></${tag}>`;
  }
  return `${open} aria-label="${number}. ${sentence}"><span class="step" aria-hidden="true"><b class="step-number">${number}</b><span>${words(sentence)}</span></span></${tag}>`;
};
