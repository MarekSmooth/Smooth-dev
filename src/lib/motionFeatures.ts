// Animation features for <LazyMotion>, split into their own chunk so the first paint and
// hydration don't wait for them (see App.tsx). domAnimation covers animate, hover, tap and
// in-view — everything the site uses (no layout/drag animations).
export { domAnimation as default } from 'framer-motion';
