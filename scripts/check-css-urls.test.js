'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const checkCssUrls = require('./check-css-urls');

test('rejects percent-encoded JavaScript instead of an SVG image', () => {
  const css = '.btn-close{background-image:url("data:image/svg+xml,export%20default%20__webpack_public_path__%20%2B%20%22static%2Fmedia%2Fsvg.bin%22")}';
  assert.throws(() => checkCssUrls(css, 'main.css'), /Invalid CSS asset URL in main.css/);
});

test('rejects unencoded module exports inside a URL', () => {
  assert.throws(() => checkCssUrls('.icon{background:url("export default icon")}', 'main.css'), /JavaScript module output/);
});
