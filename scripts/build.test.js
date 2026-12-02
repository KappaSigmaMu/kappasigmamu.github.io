'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');

const buildScript = path.join(__dirname, 'build.js');

function createFixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'ksm-build-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const paths = {
    appPublic: path.join(directory, 'public'),
    appHtml: path.join(directory, 'public/index.html'),
    appIndexJs: path.join(directory, 'src/index.js'),
  };
  fs.mkdirSync(path.join(paths.appPublic, 'wiki'), { recursive: true });
  fs.mkdirSync(path.dirname(paths.appIndexJs), { recursive: true });
  fs.writeFileSync(path.join(directory, 'package.json'), '{}');
  fs.writeFileSync(paths.appHtml, '<!doctype html><html><body></body></html>');
  fs.writeFileSync(paths.appIndexJs, 'console.log("fixture");');
  return { directory, paths };
}

function runNode(args, cwd) {
  return spawnSync(process.execPath, args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, CI: 'true', BUILD_PATH: 'build' },
    timeout: 30000,
  });
}

test('missing wiki markdown stops the build before compilation', t => {
  const { directory } = createFixture(t);
  const result = runNode([buildScript], directory);
  const output = result.stdout + result.stderr;

  assert.ifError(result.error);
  assert.equal(result.status, 1, output);
  assert.match(output, /Could not find a required file/);
  assert.match(output, /Cyborg-Guide\.md/);
  assert.doesNotMatch(output, /Creating an optimized production build/);
  assert.equal(fs.existsSync(path.join(directory, 'build')), false);
});

test('the build guard passes when all required files are present', t => {
  const { directory, paths } = createFixture(t);
  fs.writeFileSync(path.join(paths.appPublic, 'wiki/Cyborg-Guide.md'), '# Guide\n');
  const result = runNode([
    '-e',
    'require(process.argv[1]).checkRequiredBuildFiles(JSON.parse(process.argv[2]));',
    buildScript,
    JSON.stringify(paths),
  ], directory);

  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stdout + result.stderr);
});
