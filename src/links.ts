/** Where the site lives. The stores have these addresses registered, so the paths can't change. */
export const SITE_URL = 'https://agustinoberg.github.io/habitprint-site/';

interface Store {
  url: string;
  /** Until the store shows the app, its button says that it is coming and can't be pressed. */
  isOut: boolean;
}

export const STORES = {
  iphone: { url: 'https://apps.apple.com/app/id6852417922', isOut: false },
  android: {
    url: 'https://play.google.com/store/apps/details?id=com.agustinoberg.habitprint',
    isOut: false,
  },
} satisfies Record<string, Store>;

export const IS_OUT_SOMEWHERE = Object.values(STORES).some(({ isOut }) => isOut);

export const ISSUES_URL = 'https://github.com/AgustinOberg/habitprint-site/issues';
