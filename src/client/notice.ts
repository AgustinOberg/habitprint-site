import { replay } from '@/client/dom';
import { listenToPresses, press } from '@/client/seals';

/** The reminder of the page. It belongs to the habit of the widget next to it, so one prints the other. */
export const startNotice = () => {
  const notice = document.querySelector<HTMLElement>('[data-notice]');
  const message = notice?.querySelector<HTMLElement>('[data-notice-message]');
  const actions = notice?.querySelector<HTMLElement>('[data-notice-actions]');
  const icon = notice?.querySelector<HTMLElement>('.notice-icon');
  const widget = document.querySelector<HTMLElement>('.widget-one');
  const seal = widget?.querySelector<HTMLButtonElement>('[data-seal]');
  if (!notice || !message || !actions || !icon || !widget || !seal) return;
  const question = message.textContent;

  const say = ({ text, isAnswer }: { text: string; isAnswer: boolean }) => {
    message.textContent = text;
    actions.classList.toggle('is-answered', isAnswer);
    actions.inert = isAnswer;
  };

  listenToPresses({
    inside: widget,
    onPress: ({ isDone }) => {
      say({ text: isDone ? (notice.dataset.printed ?? '') : question, isAnswer: isDone });
      if (isDone) replay({ element: icon, name: 'is-hopping' });
    },
  });
  notice.querySelector('[data-notice-print]')?.addEventListener('click', () => press({ seal }));
  notice.querySelector('[data-notice-later]')?.addEventListener('click', () => {
    say({ text: notice.dataset.postponed ?? '', isAnswer: true });
  });
};
