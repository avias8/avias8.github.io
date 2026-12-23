import { layout } from './layout.mjs';

export default layout({
  title: 'Page not found | Avi Varma',
  meta: '<meta name="robots" content="noindex">',
  home: '/',
  body: `<section class="lost">
<h1>Page not found</h1>
<p class="lead">This page has moved or never existed.</p>
<p class="go"><a href="/">Go to the home page</a></p>
</section>`,
});
