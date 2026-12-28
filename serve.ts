import { watch } from 'node:fs';

/** The site at http://localhost:4173, built again each time a source changes. */

const PORT = 4173;

const build = () =>
  Bun.spawn(['bun', 'run', 'build.ts'], { stdio: ['ignore', 'inherit', 'inherit'] }).exited;

await build();
watch('src', { recursive: true }, () => void build());

Bun.serve({
  port: PORT,
  fetch: async (request) => {
    const { pathname } = new URL(request.url);
    const path = decodeURIComponent(pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    const file = Bun.file(`.${path}`);
    return (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 });
  },
});

console.info(`http://localhost:${PORT}/es/`);
