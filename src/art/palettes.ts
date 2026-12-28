/** A paper, the ink that is printed on it, and a deeper tone of the paper. The same ones as in the app. */
export interface Palette {
  paper: string;
  ink: string;
  tint: string;
}

const pair = (paper: string, ink: string, tint: string): Palette => ({ paper, ink, tint });

export const palettes = {
  tangerine: pair('#ff8b3d', '#370025', '#e36d00'),
  lime: pair('#e0f965', '#19431f', '#c5dd34'),
  lilac: pair('#bb9af1', '#260166', '#a17dd8'),
  sun: pair('#f6ca00', '#601c00', '#d6b005'),
  rose: pair('#ee9fb1', '#5c000f', '#d38295'),
  night: pair('#151412', '#feeb63', '#292826'),
  teal: pair('#58cbd5', '#001b24', '#27b0ba'),
  forest: pair('#004231', '#f4bad5', '#225a48'),
  bone: pair('#f2eee3', '#141413', '#d6d2c7'),
  sky: pair('#a8ddff', '#191f8a', '#89c1e4'),
  peach: pair('#efc189', '#5f003c', '#d4a46a'),
  cobalt: pair('#2e28cc', '#fedcf1', '#3f4aeb'),
  mint: pair('#99f6c2', '#024731', '#77daa4'),
  plum: pair('#4c0a50', '#ffc792', '#66266a'),
  coral: pair('#fa8c8a', '#001f18', '#db706f'),
  navy: pair('#11316d', '#feb18f', '#294a89'),
  pistachio: pair('#cfeba1', '#380043', '#b3cd87'),
  magenta: pair('#8c2172', '#f2f5ab', '#a8418c'),
  ice: pair('#d0f7ff', '#3f4700', '#b4d9e1'),
  olive: pair('#495001', '#ffe1f2', '#626927'),
  butter: pair('#fcf8b0', '#5e0003', '#deda96'),
  violet: pair('#5c00a2', '#b5ffbb', '#752fc0'),
  periwinkle: pair('#a5b2fe', '#0c2108', '#8a96de'),
  cherry: pair('#750820', '#fdc492', '#912d39'),
  grass: pair('#6dbb55', '#240243', '#539e3b'),
  graphite: pair('#3b434d', '#ffcebc', '#535c66'),
  blush: pair('#fee4e1', '#412c95', '#dfc7c4'),
  cocoa: pair('#492800', '#8fd6ff', '#62401d'),
} satisfies Record<string, Palette>;

export type PaletteName = keyof typeof palettes;

export const PALETTE_NAMES = Object.keys(palettes) as PaletteName[];

/** The page between the papers. */
export const page = pair('#ffffff', '#111111', '#e6e6e6');

/** What everything inside of an element is drawn with. */
export const paperStyle = ({ paper, ink, tint }: Palette) =>
  `--paper:${paper};--ink:${ink};--tint:${tint}`;
