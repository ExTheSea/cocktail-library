// GitHub Pages serves 404.html for unknown paths. Making it a copy of index.html
// lets the Angular router handle deep links such as /cocktail-library/shop.
import { copyFileSync } from 'node:fs';

copyFileSync('docs/index.html', 'docs/404.html');
