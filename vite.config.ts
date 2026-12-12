import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteOrigin(): string {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    '';
  if (!raw) return '';
  const withProtocol = raw.startsWith('http') ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, '');
}

function socialMetaOriginPlugin(): Plugin {
  return {
    name: 'social-meta-origin',
    transformIndexHtml(html) {
      return html.replace(/%SITE_ORIGIN%/g, resolveSiteOrigin());
    },
  };
}

export default defineConfig({
  plugins: [react(), socialMetaOriginPlugin()],
  server: {
    port: 5173,
    open: false,
  },
});
