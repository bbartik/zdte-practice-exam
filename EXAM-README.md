# ZDTE Exam Lab

Unofficial, independent practice simulator for Zscaler Digital Transformation Engineer (ZDTE). Original questions aligned to the six-domain blueprint embedded in the study guide, not actual exam questions. No proprietary guide is included.

## GitHub Pages

In repository Settings > Pages, choose Deploy from a branch, main, /(root), then Save. Once deployed, open https://bbartik.github.io/zdte-practice-exam/ in Safari or another modern browser. The site is public. On iPad, use Safari's Share > Add to Home Screen if desired.

## Modes

- Full: 60 randomly selected questions, 90 minutes, domain counts 13/13/10/9/8/7.
- Quick: 30 questions, 45 minutes.
- Study, domain and missed-question review: untimed with explanations.
- All modes shuffle answers and support single-select and multi-select. Multi-select uses exact-match scoring, no partial credit.
- Progress and completed-attempt summary history are stored locally in the browser. Timers use a deadline and continue while the dashboard is open or the tab is closed. No account or server-side tracking. Data is not synchronized across devices.
- 80% is a suggested study target, not an official ZDTE passing score.

## Question bank

`questions.js` contains 120 original items. Each question has a unique `id`, numeric `domain` (0 to 5), approximate study-guide section `page`, `stem`, four `options`, zero-based `correct` indices and a `why` explanation. Keep existing IDs stable when adding items so saved attempts remain valid. Domain counts: 27/27/20/17/16/13. `index.html` is the responsive app. No build step or dependencies are required.

Source: ZDTE Exam Study Guide, embedded blueprint and corresponding sections. Technical details, licensing and UI paths may change; confirm against current official product documentation. Illustrative sizing figures are explicitly assumed. The question bank is not an official Zscaler exam or endorsed product.
