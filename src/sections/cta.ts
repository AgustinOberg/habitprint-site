/** An arrow that falls into a tray: what the whole world reads as a download. */
const ARROW =
  '<svg class="cta-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="cta-arrow" d="M12 3.5v11.5M6.8 10.2 12 15.4l5.2-5.2"/><path d="M4.5 20.5h15"/></svg>';

interface CtaParams {
  label: string;
  href: string;
  /** What the scripts look for. */
  data?: string;
  className?: string;
}

/**
 * The only button that downloads. It is black on the papers and white on black, and nothing else on the
 * page looks like it, because every other thing has the colors of its paper.
 */
export const cta = ({ label, href, data = '', className = '' }: CtaParams) =>
  `<a class="cta ${className}" href="${href}" ${data}>${ARROW}<span>${label}</span></a>`;

interface SoonParams {
  label: string;
  /** Which phone it is for, when there is more than one. */
  detail?: string;
  data?: string;
}

/** The place of a download that can't be done yet. Only its line is drawn, like a day that is still open. */
export const soon = ({ label, detail, data = '' }: SoonParams) =>
  `<button type="button" class="cta is-soon" disabled ${data}><span>${label}${detail === undefined ? '' : ` <small>${detail}</small>`}</span></button>`;
