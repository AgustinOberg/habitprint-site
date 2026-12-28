# HabitPrint site

The page of [HabitPrint](https://agustinoberg.github.io/habitprint-site/), a habit tracker for iPhone and Android, with its help and its privacy policy. In English and in Spanish.

Every stamp, ink and measure comes from the app. Nothing on the page is a video of it: the seals, the timer, the year and the awards are drawn with the same shapes, so the visitor can press them.

## How it is made

There is no framework. TypeScript writes the HTML once, and a small script makes it answer.

| Where           | What                                                                   |
| --------------- | ---------------------------------------------------------------------- |
| `src/text/`     | Every word of the page, in each language                               |
| `src/art/`      | Colors, stamps, seals and postage stamps, with the measures of the app |
| `src/sections/` | One file for each part of the page, from top to bottom                 |
| `src/client/`   | What happens when somebody presses, writes, scrolls or drags           |
| `src/styles/`   | One sheet for each part, and `motion.css` for who asks for less of it  |
| `src/pages/`    | The pages, made of their sections                                      |

GitHub Pages serves this repository as it is, so the HTML and `assets/` are committed too. They are written by the build and never edited by hand.

```sh
bun install
bun run dev    # http://localhost:4173, built again on each change
bun run build  # writes the site
bun run card   # takes the pictures of a shared link and of the home screen, with Chrome
bun run check  # types and format
```

When a store starts to show the app, set its `isOut` to `true` in `src/links.ts` and build again: its button stops saying that it is coming and becomes a download.

The stores have `/`, `/es/`, `/privacy/` and `/es/privacy/` registered. Those addresses can't change.

## Licenses

The font is Dela Gothic One, under the license in `assets/DelaGothicOne-OFL.txt`. The stamps are drawn from Phosphor Icons, under the license in `assets/phosphor-LICENSE.txt`.
