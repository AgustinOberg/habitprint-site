import { all } from '@/client/dom';
import { carve } from '@/client/seals';

/** The habit that the visitor writes, which is on more than one part of the page. */
export interface Visitor {
  name: string;
  /** The path of its stamp. */
  shape: string;
  paper: string;
  ink: string;
  tint: string;
}

export const showName = (name: string) => {
  for (const element of all('[data-visitor-name]')) element.textContent = name;
  for (const seal of all('.visitor-seal')) seal.setAttribute('aria-label', name);
};

export const showShape = (shape: string) => {
  for (const seal of all('.visitor-seal')) carve({ seal, shape });
  for (const path of all<SVGPathElement>('[data-visitor-shape]')) path.setAttribute('d', shape);
};

export const showColors = ({ paper, ink, tint }: Pick<Visitor, 'paper' | 'ink' | 'tint'>) => {
  for (const section of all('[data-visitor]')) {
    section.style.setProperty('--paper', paper);
    section.style.setProperty('--ink', ink);
    section.style.setProperty('--tint', tint);
  }
};
