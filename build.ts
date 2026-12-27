import stamps from './stamps.json';

/** One page of the site, in one language. */
interface Page {
  path: string;
  lang: 'en' | 'es';
  /** The same page in the other language. */
  other: string;
  title: string;
  description: string;
  body: string;
}

const flower = `<svg class="stamp" viewBox="0 0 100 100" aria-hidden="true"><path d="${stamps.flower}" fill-rule="evenodd"/></svg>`;

const row = ['book', 'lotus', 'drop', 'dumbbell', 'apple', 'guitar', 'moon']
  .map((name) => {
    const path = stamps[name as keyof typeof stamps];
    return `<span class="${name}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${path}" fill-rule="evenodd"/></svg></span>`;
  })
  .join('');

const issues = 'https://github.com/AgustinOberg/habitprint-site/issues';

const pages: Page[] = [
  {
    path: 'index.html',
    lang: 'en',
    other: 'es/',
    title: 'HabitPrint',
    description: 'A habit tracker where every habit is a stamp. Free, offline and without an account.',
    body: `
<h1>Every habit is a stamp</h1>
<p class="lead">HabitPrint is a habit tracker for iPhone. Do it, press it, and the day keeps your print. It is free, it works offline, and it has no account.</p>
<h2>Help</h2>
<h3>How do I undo a print?</h3>
<p>Press it again. Any past day can be corrected too, from the week or from the calendar of the habit.</p>
<h3>A reminder didn’t come</h3>
<p>Reminders stay quiet on a day that is already done, on a day of rest, and in a week that reached its goal. If one is still missing, check in Settings → Apps → HabitPrint that notifications are allowed.</p>
<h3>How do I move my habits to another iPhone?</h3>
<p>In the settings of the app, choose “Save a copy” and keep the file. On the other iPhone, choose “Restore a copy” and pick it.</p>
<h3>How do I use it with Siri?</h3>
<p>Say “Complete Read in HabitPrint”, with the name of your habit. The same actions are in the Shortcuts app.</p>
<h2>Something else?</h2>
<p><a href="${issues}">Write it on GitHub</a>. Please don’t put personal information there, because anyone can read it.</p>
<p><a href="privacy/">Privacy policy</a></p>`,
  },
  {
    path: 'es/index.html',
    lang: 'es',
    other: '../',
    title: 'HabitPrint',
    description: 'Hábitos que dejan una estampa. Gratis, sin conexión y sin cuenta.',
    body: `
<h1>Cada hábito es un sello</h1>
<p class="lead">HabitPrint es una app de hábitos para iPhone. Lo hacés, lo apretás, y el día guarda tu estampa. Es gratis, funciona sin conexión y no pide cuenta.</p>
<h2>Ayuda</h2>
<h3>¿Cómo borro una estampa?</h3>
<p>Apretala otra vez. También se puede corregir cualquier día pasado, desde la semana o desde el calendario del hábito.</p>
<h3>No me llegó un recordatorio</h3>
<p>Los recordatorios no suenan en un día que ya está hecho, en un día de descanso ni en una semana que llegó a su meta. Si igual falta alguno, fijate en Configuración → Apps → HabitPrint que las notificaciones estén permitidas.</p>
<h3>¿Cómo paso mis hábitos a otro iPhone?</h3>
<p>En los ajustes de la app, elegí “Guardar una copia” y guardá el archivo. En el otro iPhone, elegí “Restaurar una copia” y abrilo.</p>
<h3>¿Cómo lo uso con Siri?</h3>
<p>Decí “Completar Leer en HabitPrint”, con el nombre de tu hábito. Las mismas acciones están en la app Atajos.</p>
<h2>¿Otra cosa?</h2>
<p><a href="${issues}">Escribilo en GitHub</a>. No pongas datos personales ahí, porque lo puede leer cualquiera.</p>
<p><a href="privacy/">Política de privacidad</a></p>`,
  },
  {
    path: 'privacy/index.html',
    lang: 'en',
    other: '../es/privacy/',
    title: 'Privacy policy · HabitPrint',
    description: 'HabitPrint collects nothing.',
    body: `
<h1>HabitPrint collects nothing</h1>
<p class="lead">Your habits, your notes and your history are saved on your iPhone and nowhere else. The app has no account, no ads, no analytics and no servers.</p>
<p class="date">Last updated: December 27, 2026</p>
<h2>What is on your iPhone</h2>
<p>What you write and print in the app is kept in its own storage, which its widgets and its Siri actions also read. If you back up your iPhone with iCloud or a computer, Apple includes that storage in your backup, under its own privacy policy.</p>
<h2>What the app asks for</h2>
<ul>
<li><b>Notifications</b>, for the reminders that you set. The iPhone schedules them itself.</li>
<li><b>Alarms</b>, to ring when a timer that you started is over.</li>
<li><b>Adding to Photos</b>, only if you choose to save a picture there. The app can’t see your photos.</li>
<li><b>Reading from Health</b>, only for the habits that you link to it, such as steps, water or sleep.</li>
</ul>
<p>The app works without any of them.</p>
<h2>Health</h2>
<p>If you link a habit to Apple Health, the app reads on your iPhone what Health counted for it, and prints the day when your goal is reached. What it counted is saved with the history of the habit, like what you write yourself. The app never writes in Health, and what it reads is not used for ads and is not sent to the developer or to anyone else. It is part of a copy or a picture only if you make one. You can unlink the habit in the app, or take the permission back in the Health app, whenever you want.</p>
<h2>Siri and Apple Intelligence</h2>
<p>The names of your habits are given to the system, so that Siri, Spotlight and Shortcuts can find them. On an iPhone with Apple Intelligence, the model on the device may read the name of a new habit to suggest a stamp. The developer receives none of it. Apple’s privacy policy covers what Siri does with your requests.</p>
<h2>What leaves the phone</h2>
<p>Only what you send: a picture that you share, or a copy of your habits that you save as a file.</p>
<h2>Deleting everything</h2>
<p>Choose “Start over” in the settings of the app, or delete the app. The copies and pictures that you saved elsewhere are yours to delete.</p>
<h2>Children</h2>
<p>The app collects no information from anyone, children included.</p>
<h2>Changes and questions</h2>
<p>If this ever changes, this page will say so before the app does. For questions, <a href="${issues}">write on GitHub</a>, without personal information, because anyone can read it.</p>
<p><a href="../">HabitPrint</a></p>`,
  },
  {
    path: 'es/privacy/index.html',
    lang: 'es',
    other: '../../privacy/',
    title: 'Política de privacidad · HabitPrint',
    description: 'HabitPrint no recopila nada.',
    body: `
<h1>HabitPrint no recopila nada</h1>
<p class="lead">Tus hábitos, tus notas y tu historial se guardan en tu iPhone y en ningún otro lado. La app no tiene cuenta, publicidad, analíticas ni servidores.</p>
<p class="date">Última actualización: 27 de diciembre de 2026</p>
<h2>Qué queda en tu iPhone</h2>
<p>Lo que escribís y estampás en la app se guarda en su propio espacio, que también leen sus widgets y sus acciones de Siri. Si hacés una copia de seguridad del iPhone con iCloud o con una computadora, Apple incluye ese espacio en tu copia, según su propia política de privacidad.</p>
<h2>Qué pide la app</h2>
<ul>
<li><b>Notificaciones</b>, para los recordatorios que elegís. Los programa el mismo iPhone.</li>
<li><b>Alarmas</b>, para sonar cuando termina un timer que empezaste.</li>
<li><b>Agregar a Fotos</b>, solo si elegís guardar una imagen ahí. La app no puede ver tus fotos.</li>
<li><b>Leer de Salud</b>, solo para los hábitos que conectás, como los pasos, el agua o el sueño.</li>
</ul>
<p>La app funciona sin ninguno de ellos.</p>
<h2>Salud</h2>
<p>Si conectás un hábito con Salud de Apple, la app lee en tu iPhone lo que Salud contó para ese hábito y estampa el día cuando llegás a tu meta. Lo que contó se guarda con el historial del hábito, igual que lo que anotás vos. La app nunca escribe en Salud, y lo que lee no se usa para publicidad ni se le manda a quien la desarrolla ni a nadie más. Está en una copia o en una imagen solo si la hacés vos. Podés desconectar el hábito en la app, o sacar el permiso en la app Salud, cuando quieras.</p>
<h2>Siri y Apple Intelligence</h2>
<p>Los nombres de tus hábitos se le pasan al sistema para que Siri, Spotlight y Atajos los encuentren. En un iPhone con Apple Intelligence, el modelo del dispositivo puede leer el nombre de un hábito nuevo para sugerir un sello. Quien desarrolla la app no recibe nada de eso. La política de privacidad de Apple explica qué hace Siri con tus pedidos.</p>
<h2>Qué sale del teléfono</h2>
<p>Solo lo que mandás: una imagen que compartís, o una copia de tus hábitos que guardás como archivo.</p>
<h2>Borrar todo</h2>
<p>Elegí “Volver a comenzar” en los ajustes de la app, o borrá la app. Las copias y las imágenes que guardaste en otro lado las borrás vos.</p>
<h2>Menores</h2>
<p>La app no recopila información de nadie, tampoco de menores.</p>
<h2>Cambios y preguntas</h2>
<p>Si esto cambia alguna vez, esta página lo va a decir antes que la app. Si tenés preguntas, <a href="${issues}">escribilas en GitHub</a>, sin datos personales, porque lo puede leer cualquiera.</p>
<p><a href="../">HabitPrint</a></p>`,
  },
];

const languageName = { en: 'English', es: 'Español' };

for (const { path, lang, other, title, description, body } of pages) {
  const root = '../'.repeat(path.split('/').length - 1);
  const otherLang = lang === 'en' ? 'es' : 'en';
  await Bun.write(
    path,
    `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="alternate" hreflang="${otherLang}" href="${other}">
<link rel="stylesheet" href="${root}style.css">
</head>
<body>
<header><a class="mark" href="${root}${lang === 'es' ? 'es/' : ''}">${flower}HabitPrint</a><a href="${other}" lang="${otherLang}">${languageName[otherLang]}</a></header>
<main>${body}
</main>
<footer>${row}</footer>
</body>
</html>
`,
  );
}
