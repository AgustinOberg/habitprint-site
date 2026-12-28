import type { PaletteName } from '@/art/palettes';
import { ISSUES_URL } from '@/links';

export const en = {
  languageName: 'English',
  title: 'HabitPrint: a habit tracker app',
  description:
    'A free habit tracker for iPhone and Android. Write down what you want to do every day, check it off with one tap, and see how far you got. No account and no ads.',
  today: 'today',
  nav: { home: 'HabitPrint, home', help: 'Help', privacy: 'Privacy' },
  stores: {
    iphone: 'Download for iPhone',
    android: 'Download for Android',
    note: 'It’s free. No account and no ads.',
    /** What a button says until its store has the app. */
    soon: 'Coming soon',
    soonOn: { iphone: 'for iPhone', android: 'for Android' },
  },
  hero: {
    title: 'Track your habits every day',
    lead: 'HabitPrint is a habit tracker app. Write down what you want to do every day, like reading or working out, and check it off with one tap when you do it.',
  },
  phone: {
    /** What is left, from none to all six. */
    left: [
      'All done!',
      '1 left today',
      '2 left today',
      '3 left today',
      '4 left today',
      '5 left today',
      '6 left today',
    ],
    habits: {
      read: 'Read',
      train: 'Work out',
      meditate: 'Meditate',
      water: 'Drink water',
      fruit: 'Eat fruit',
      plants: 'Water the plants',
    },
    tabs: ['Week', 'Month', 'Year'],
    hint: 'This is the app. Try it: tap a habit.',
    done: 'Nice! That’s everything for today.',
  },
  writer: {
    heading: 'How it works',
    title: 'Add a habit',
    label: 'Write your habit',
    first: 'Run',
    examples: ['Learn French', 'Walk the dog', 'Play the piano', 'Call mom', 'Bake bread', 'Run'],
    message: 'Type any habit below. The app finds a stamp that goes with it.',
    colors: 'Pick a color',
    year: 'And this is how it looks after a year.',
  },
  day: {
    /** What is left, from none to four. */
    left: ['All done for today!', '1 to go', '2 to go', '3 to go', '4 to go'],
    title: 'When you do it, tap the stamp',
    message:
      'That’s it, the day is checked off. If it’s something you do little by little, like drinking water, the stamp fills up. And if you miss a day, no big deal: what you already did stays there.',
    visitorStatus: ['Starts today', 'Done! Your first day'],
    habits: {
      fruit: { name: 'Eat fruit', status: ['3 days in a row', 'Done! 4 in a row'] },
      water: {
        name: 'Drink water',
        status: [
          'Nothing yet, the goal is 2 liters',
          'Half a liter of 2',
          '1 liter of 2',
          '1 and a half liters of 2',
          'Done! 6 in a row',
        ],
      },
      meditate: { name: 'Meditate', status: ['14 days in a row', 'Done! 15 in a row'] },
    },
  },
  year: {
    title: 'See everything you did',
    count: 'times in a year',
    message: 'You get the whole week, month and year, to see how each habit is going.',
    again: 'Play again',
  },
  timer: {
    title: 'It has a timer too',
    message:
      'For studying, meditating or practicing for a while. The stamp fills up as you go, even with your phone locked. When time is up, the day checks itself off.',
    done: 'Time’s up! Checked off.',
  },
  anywhere: {
    title: 'No need to open the app',
    message: 'Add a widget to your home screen and tap it right there. These ones work, try them.',
    widget: 'Read',
    tiles: ['Work out', 'Eat fruit', 'Drink water', 'Meditate'],
    siri: '“Complete Read in HabitPrint”',
    siriMessage: 'On iPhone you can also ask Siri.',
    notice: {
      title: 'Read',
      message: 'Today still needs its print.',
      print: 'Print',
      later: 'In an hour',
      printed: 'Done today.',
      postponed: 'All right, in an hour.',
    },
    noticeMessage: 'It reminds you at the time you choose, and only if you haven’t done it yet.',
  },
  awards: {
    title: 'Every award is a postage stamp',
    message:
      'You get the first one as soon as you start, and there’s a new one every month. Tap them to see the back.',
    turn: 'Turn over',
    number: 'Award',
    months: { jan: 'JAN', feb: 'FEB', mar: 'MAR', apr: 'APR' },
    edition: 'january',
    names: {
      first: 'The first time',
      week: '7 days in a row',
      fifty: '50 times',
      whole: 'A full week',
      month: 'A whole month',
      edition: 'January edition',
    },
    habits: {
      read: 'Read',
      meditate: 'Meditate',
      train: 'Work out',
      sleep: 'Sleep early',
      fruit: 'Eat fruit',
      water: 'Drink water',
    },
  },
  screens: {
    title: 'Take a look inside',
    shots: {
      month: 'Your month',
      year: 'Your year',
      progress: 'Your progress',
      timer: 'The timer',
      awards: 'Your awards',
      share: 'Made to share',
    },
  },
  without: {
    title: 'Free, no strings attached',
    items: [
      ['No account.', 'Open it and start.'],
      ['No ads.', 'Not a single one.'],
      ['No payments.', 'All of it is free. There’s no premium version.'],
      ['No guilt.', 'If you miss a day, pick it up tomorrow.'],
    ],
    message: 'It works offline, and your habits are saved on your phone.',
  },
  help: {
    title: 'Help',
    questions: [
      [
        'How do I uncheck a day?',
        'Tap the stamp again. You can also correct any past day, from the week or from the calendar of the habit.',
      ],
      [
        'A reminder didn’t come',
        'The app doesn’t remind you if you already did it that day, on your days off, or once you reach your goal for the week. If one is still missing, check in Settings → Apps → HabitPrint that notifications are allowed. On Android they can come a few minutes late, to save battery.',
      ],
      [
        'How do I move my habits to another phone?',
        'In the settings of the app, choose “Save a copy” and keep the file. On the other phone, choose “Restore a copy” and pick it. It also works from iPhone to Android, and back.',
      ],
      [
        'How do I use it with Siri?',
        'On iPhone, say “Complete Read in HabitPrint”, with the name of your habit. The same actions are in the Shortcuts app.',
      ],
      [
        'Any other question?',
        `<a href="${ISSUES_URL}">Write it on GitHub</a>. Please don’t put personal information there, because anyone can read it.`,
      ],
    ],
  },
  start: { title: 'Start today', before: 'Download the app and add your first habit:' },
  /** The same end of the page, until a store has the app. */
  startSoon: { title: 'Almost here', before: 'Start thinking of your first habit:' },
  pad: { note: 'Free habit tracker', get: 'Download' },
  trademarks:
    'Apple, App Store, iPhone and Siri are trademarks of Apple Inc. Android and Google Play are trademarks of Google LLC.',
  colors: {
    tangerine: 'Orange and plum',
    lime: 'Lime and green',
    lilac: 'Lilac and violet',
    sun: 'Yellow and brown',
    rose: 'Rose and burgundy',
    night: 'Black and moon yellow',
    teal: 'Turquoise and petrol',
    forest: 'Forest green and pink',
    bone: 'Bone and black',
    sky: 'Sky and night blue',
    peach: 'Peach and wine',
    cobalt: 'Cobalt and pink',
    mint: 'Mint and green',
    plum: 'Plum and peach',
    coral: 'Coral and pine',
    navy: 'Navy and apricot',
    pistachio: 'Pistachio and aubergine',
    magenta: 'Magenta and cream',
    ice: 'Ice and olive',
    olive: 'Olive and pale pink',
    butter: 'Butter and garnet',
    violet: 'Violet and mint',
    periwinkle: 'Periwinkle and moss',
    cherry: 'Cherry and apricot',
    grass: 'Grass and violet',
    graphite: 'Graphite and salmon',
    blush: 'Pale pink and indigo',
    cocoa: 'Cocoa and light blue',
  } satisfies Record<PaletteName, string>,
};

export type SiteText = typeof en;
