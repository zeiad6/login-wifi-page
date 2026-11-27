import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.rsc': 'text/plain; charset=utf-8'
};

export const SUBS = {
  '$(link-login)': '/login',
  '$(link-login-only)': '/login',
  '$(link-orig)': 'https://example.com/',
  '$(link-redirect)': 'https://example.com/',
  '$(link-status)': '/status',
  '$(link-logout)': '/logout',
  '$(username)': '1234567890',
  '$(session-time-left)': '45m',
  '$(uptime)': '1h 15m',
  '$(bytes-out-nice)': '120.5 MiB',
  '$(bytes-in-nice)': '12.1 MiB',
  '$(ip)': '10.5.50.42',
  '$(mac)': 'AA:BB:CC:DD:EE:FF',
  '$(interface-name)': 'eb-hotspot',
  '$(chap-id)': 'chapid123',
  '$(chap-challenge)': 'challenge456',
  '$(error)': ''
};

export function substitute(html, { chap = true, error = '' } = {}) {
  let out = html;
  for (const [key, value] of Object.entries(SUBS)) {
    if (!chap && (key === '$(chap-id)' || key === '$(chap-challenge)')) {
      out = out.split(key).join(key); // keep the literal RouterOS placeholder
    } else if (key === '$(error)') {
      out = out.split(key).join(error);
    } else {
      out = out.split(key).join(value);
    }
  }
  return out;
}

export async function startServer(root) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://local');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/favicon.ico') {
      res.writeHead(204).end();
      return;
    }
    // Theme pages are deployed at the hotspot root, so a preview server can
    // resolve /themes/<id>/fonts/* from the shared fonts directory as a fallback.
    const fontFallback = pathname.match(/^\/themes\/[^/]+\/fonts\/(.+)$/);
    if (fontFallback) pathname = '/fonts/' + fontFallback[1];
    const file = path.resolve(root, '.' + pathname);
    if (!file.startsWith(root + path.sep) && file !== root) {
      res.writeHead(403).end('forbidden');
      return;
    }
    try {
      const info = await stat(file);
      if (!info.isFile()) throw new Error('not a file');
      let body = await readFile(file);
      if (pathname.endsWith('.html')) {
        const noChap = url.searchParams.has('nochap');
        const error = url.searchParams.get('rosError') || '';
        body = substitute(body.toString('utf8'), { chap: !noChap, error });
      }
      res.writeHead(200, {
        'content-type': MIME[path.extname(file)] || 'application/octet-stream',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff'
      });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('not found');
    }
  });
  server.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  const { port } = server.address();
  return {
    base: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve) => server.close(resolve))
  };
}
