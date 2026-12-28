import { palettes, paperStyle } from '@/art/palettes';
import { sharedStamps } from '@/art/stamp';
import { document, header, pageFooter, type Lang } from '@/pages/document';
import { privacy as privacyTexts } from '@/text/privacy';

export const privacy = (lang: Lang) => {
  const page = 'privacy/';
  const { title, description, body } = privacyTexts[lang];
  return document({
    lang,
    page,
    title,
    description,
    body: `<body class="paper" style="${paperStyle(palettes.tangerine)}">
${sharedStamps()}
${header({ lang, page })}
<main class="reading">${body}</main>
${pageFooter({ lang, page })}
</body>`,
  });
};
