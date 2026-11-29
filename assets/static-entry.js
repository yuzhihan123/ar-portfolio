// Static Pages entry: reuse original components without a server-side router.
import { i as react, t as client } from './framework-CXnKph_e.js';
import { pages } from './static-pages.js?v=c587f4157c10';
const name=document.querySelector('meta[name="portfolio-page"]').content;
client().hydrateRoot(document.body,react().createElement(pages[name]));
