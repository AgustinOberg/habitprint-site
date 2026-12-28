import { paperStyle, type Palette } from '@/art/palettes';

/** The edge of the next paper, which comes in like wet ink and is flat once it is in place. */
export const tide = ({ paper, isVisitor = false }: { paper: Palette; isVisitor?: boolean }) =>
  `<div class="tide" style="${paperStyle(paper)}" aria-hidden="true" data-tide${isVisitor ? ' data-visitor' : ''}><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path/></svg></div>`;
