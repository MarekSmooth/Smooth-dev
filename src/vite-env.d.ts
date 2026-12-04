/// <reference types="vite/client" />

// react-dom ships this entry without its own typings; it exposes the same API as react-dom/server.
declare module 'react-dom/server.browser' {
  export { renderToReadableStream } from 'react-dom/server';
}
