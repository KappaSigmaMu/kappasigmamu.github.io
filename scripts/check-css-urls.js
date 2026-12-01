'use strict';

function checkCssUrls(css, assetName) {
  for (const [url] of css.matchAll(/url\([^)]*\)/gi)) {
    if (/__webpack_public_path__|export(?:\s|%20)+default/i.test(url)) {
      throw new Error(`Invalid CSS asset URL in ${assetName}: JavaScript module output was embedded in url().`);
    }
  }
}

module.exports = checkCssUrls;
