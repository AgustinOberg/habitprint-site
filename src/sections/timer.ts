import { palettes, paperStyle } from '@/art/palettes';
import { pathOf } from '@/art/stamp';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

/** The minutes of the timer. Scrolling makes them pass. */
export const TIMER_MINUTES = 20;

const digits = `${TIMER_MINUTES}:00`;

/** A stamp that fills with ink while the visitor scrolls, like the one of a running timer. */
export const timer = (text: SiteText) => {
  const { title, message, done } = text.timer;
  return `<section class="paper timer" style="${paperStyle(palettes.plum)}" data-timer data-minutes="${TIMER_MINUTES}">
<div class="timer-stage">
<div class="timer-words">
${printed({ tag: 'h2', sentence: title, className: 'huge-ish' })}
<p>${message}</p>
</div>
<div class="timer-stamp">
<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="ink-level"><path data-timer-ink d="M0 100H100V101H0Z"/></clipPath></defs><path class="timer-ghost" d="${pathOf('guitar')}" fill-rule="evenodd"/><path d="${pathOf('guitar')}" fill-rule="evenodd" clip-path="url(#ink-level)"/></svg>
</div>
<div class="timer-clock"><p class="clock" aria-hidden="true" data-timer-clock>${[...digits].map((digit) => `<span>${digit}</span>`).join('')}</p><p class="timer-done" data-timer-done>${done}</p></div>
</div>
</section>`;
};
