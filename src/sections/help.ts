import { page, paperStyle } from '@/art/palettes';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

/** The support page of both stores. */
export const help = (text: SiteText) => {
  const { title, questions } = text.help;
  return `<section class="paper help" id="help" style="${paperStyle(page)}">
${printed({ tag: 'h2', sentence: title, className: 'huge-ish' })}
<div class="questions">${questions
    .map(
      ([question, answer]) =>
        `<details name="help"><summary>${question}</summary><p>${answer}</p></details>`,
    )
    .join('')}</div>
</section>`;
};
