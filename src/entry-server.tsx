import { StrictMode } from 'react';
// The web-streams renderer, not renderToPipeableStream: React 18's Node stream writer can leave a
// NUL byte where a multi-byte UTF-8 character (č, š, ©…) lands on its internal buffer boundary.
import { renderToReadableStream } from 'react-dom/server.browser';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { PAGE_ROUTES, NOT_FOUND_ROUTE, LEGACY_REDIRECTS, SITE_URL, routeTitle, routeDescription } from './routes';
export { t } from './i18n/texts';
export { structuredDataFor } from './lib/structuredData';

/**
 * Renders one URL to HTML for the build-time prerender. Waits for every lazy route chunk
 * (allReady) so the output contains the page's full text, not a Suspense fallback.
 */
export async function render(url: string): Promise<string> {
  let renderError: unknown = null;
  const stream = await renderToReadableStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    {
      onError(error) {
        renderError = error;
      },
    },
  );
  await stream.allReady;
  const html = await new Response(stream).text();
  if (renderError) throw renderError;
  return html;
}
