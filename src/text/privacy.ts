import { ISSUES_URL } from '@/links';

interface PrivacyText {
  title: string;
  description: string;
  /** The stores point to this text. When it changes, so does the date in it. */
  body: string;
}

export const privacy: Record<'en' | 'es', PrivacyText> = {
  en: {
    title: 'Privacy policy · HabitPrint',
    description: 'HabitPrint collects nothing.',
    body: `<h1>HabitPrint collects nothing</h1>
<p class="lead">Your habits, your notes and your history are saved on your phone and nowhere else. The app, for iPhone and Android, has no account, no ads, no analytics and no servers.</p>
<p class="date">Last updated: December 27, 2026</p>
<h2>What is on your phone</h2>
<p>What you write and print in the app is kept in its own storage, which its widgets also read, and its Siri actions on iPhone. If your phone makes backups, with iCloud, a computer or your Google account, that storage is part of your backup, under the privacy policy of Apple or Google. The developer can’t see it.</p>
<h2>What the app asks for</h2>
<ul>
<li><b>Notifications</b>, for the reminders that you set and for how a habit is going. The phone schedules them itself.</li>
<li><b>Alarms</b>, to ring when a timer that you started is over.</li>
<li><b>Adding to Photos</b>, on iPhone, only if you choose to save a picture there. The app can’t see your photos.</li>
</ul>
<p>The app works without any of them.</p>
<h2>Siri and Apple Intelligence</h2>
<p>On iPhone, the names of your habits are given to the system, so that Siri, Spotlight and Shortcuts can find them. On an iPhone with Apple Intelligence, the model on the device may read the name of a new habit to suggest a stamp. The developer receives none of it. Apple’s privacy policy covers what Siri does with your requests.</p>
<h2>What leaves the phone</h2>
<p>Only what you send: a picture that you share, or a copy of your habits that you save as a file.</p>
<h2>Deleting everything</h2>
<p>Choose “Start over” in the settings of the app, or delete the app. The copies and pictures that you saved elsewhere are yours to delete.</p>
<h2>Children</h2>
<p>The app collects no information from anyone, children included.</p>
<h2>Changes and questions</h2>
<p>If this ever changes, this page will say so before the app does. For questions, <a href="${ISSUES_URL}">write on GitHub</a>, without personal information, because anyone can read it.</p>`,
  },
  es: {
    title: 'Política de privacidad · HabitPrint',
    description: 'HabitPrint no recopila nada.',
    body: `<h1>HabitPrint no recopila nada</h1>
<p class="lead">Tus hábitos, tus notas y tu historial se guardan en tu teléfono y en ningún otro lado. La app, para iPhone y Android, no tiene cuenta, publicidad, analíticas ni servidores.</p>
<p class="date">Última actualización: 27 de diciembre de 2026</p>
<h2>Qué queda en tu teléfono</h2>
<p>Lo que escribís y estampás en la app se guarda en su propio espacio, que también leen sus widgets y, en iPhone, sus acciones de Siri. Si tu teléfono hace copias de seguridad, con iCloud, con una computadora o con tu cuenta de Google, ese espacio es parte de tu copia, según la política de privacidad de Apple o de Google. Quien desarrolla la app no puede verla.</p>
<h2>Qué pide la app</h2>
<ul>
<li><b>Notificaciones</b>, para los recordatorios que elegís y para contarte cómo viene un hábito. Los programa el mismo teléfono.</li>
<li><b>Alarmas</b>, para sonar cuando termina un timer que empezaste.</li>
<li><b>Agregar a Fotos</b>, en iPhone, solo si elegís guardar una imagen ahí. La app no puede ver tus fotos.</li>
</ul>
<p>La app funciona sin ninguno de los tres.</p>
<h2>Siri y Apple Intelligence</h2>
<p>En iPhone, los nombres de tus hábitos se le pasan al sistema para que Siri, Spotlight y Atajos los encuentren. En un iPhone con Apple Intelligence, el modelo del dispositivo puede leer el nombre de un hábito nuevo para sugerir un sello. Quien desarrolla la app no recibe nada de eso. La política de privacidad de Apple explica qué hace Siri con tus pedidos.</p>
<h2>Qué sale del teléfono</h2>
<p>Solo lo que mandás: una imagen que compartís, o una copia de tus hábitos que guardás como archivo.</p>
<h2>Borrar todo</h2>
<p>Elegí “Volver a comenzar” en los ajustes de la app, o borrá la app. Las copias y las imágenes que guardaste en otro lado las borrás vos.</p>
<h2>Menores</h2>
<p>La app no recopila información de nadie, tampoco de menores.</p>
<h2>Cambios y preguntas</h2>
<p>Si esto cambia alguna vez, esta página lo va a decir antes que la app. Si tenés preguntas, <a href="${ISSUES_URL}">escribilas en GitHub</a>, sin datos personales, porque lo puede leer cualquiera.</p>`,
  },
};
