import { defineConfig } from 'cypress';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { load } from 'js-yaml';
import path from 'path';

const CHOPSTICKS_RPC = 'http://localhost:8000';
const FAILED_TESTS_CACHE = path.join(__dirname, 'cypress/.cache/failed-tests.json');
const TRANSACTION_INCLUSION_TIMEOUT = 60000;
const TRANSACTION_POLL_INTERVAL = 100;

async function chopsticksRpc<T>(method: string, params: unknown[] = []): Promise<T> {
  const response = await fetch(CHOPSTICKS_RPC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  const payload = await response.json();

  if (payload.error) {
    throw new Error(payload.error.message);
  }

  return payload.result as T;
}

async function clearPendingExtrinsics(): Promise<void> {
  const pending = await chopsticksRpc<string[]>('author_pendingExtrinsics');
  if (pending.length === 0) return;

  await chopsticksRpc('author_removeExtrinsic', [pending]);
}

const delay = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function waitForTransactionInclusion(timeout = TRANSACTION_INCLUSION_TIMEOUT): Promise<void> {
  const startedAt = Date.now();
  const initialHeader = await chopsticksRpc<{ number: string }>('chain_getHeader');
  let sawPendingTransaction = false;

  while (Date.now() - startedAt < timeout) {
    const pending = await chopsticksRpc<string[]>('author_pendingExtrinsics');
    if (pending.length > 0) sawPendingTransaction = true;
    if (sawPendingTransaction && pending.length === 0) {
      const currentHeader = await chopsticksRpc<{ number: string }>('chain_getHeader');
      if (currentHeader.number !== initialHeader.number) return;
    }
    await delay(TRANSACTION_POLL_INTERVAL);
  }

  throw new Error(`Chopsticks did not include a pending transaction within ${timeout}ms`);
}

function loadImportStorage() {
  const config = load(readFileSync('config/kusama.yml', 'utf8')) as Record<string, unknown>;
  return config['import-storage'];
}

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')
      cypressGrepPlugin(config)

      on('task', {
        async waitForTransactionInclusion(timeout: number | null) {
          await waitForTransactionInclusion(timeout ?? TRANSACTION_INCLUSION_TIMEOUT);
          return null;
        },
        async resetChopsticksStorage() {
          await clearPendingExtrinsics();
          await chopsticksRpc('dev_setStorage', [loadImportStorage()]);
          return null;
        },
        async clearChopsticksIndices() {
          await chopsticksRpc('dev_setStorage', [{ Indices: { $removePrefix: ['Accounts'] } }]);
          return null;
        },
      });

      on('after:run', (results) => {
        const failed = results.runs.flatMap((run) =>
          run.tests
            .filter((test) => test.state === 'failed')
            .map((test) => ({
              spec: run.spec.relative,
              title: test.title.join(' '),
            }))
        );

        mkdirSync(path.dirname(FAILED_TESTS_CACHE), { recursive: true });
        writeFileSync(FAILED_TESTS_CACHE, JSON.stringify(failed, null, 2));
      });

      // Videos for PR descriptions: a 1920x1080 window shows the 1280x720 app at full scale.
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push(
            '--use-gl=angle',
            '--use-angle=swiftshader',
            '--enable-unsafe-swiftshader',
            '--ignore-gpu-blocklist'
          );
        }
        if (config.video && browser.name === 'electron') {
          launchOptions.preferences.width = 1920;
          launchOptions.preferences.height = 1080;
        }
        return launchOptions;
      });

      return config;
    },
    specPattern: 'cypress/e2e/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.ts',

    viewportWidth: 1280,
    viewportHeight: 720,

    video: process.env.E2E_VIDEO === 'true',
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',

    retries: {
      runMode: 1,
      openMode: 0,
    },

    defaultCommandTimeout: 10000,
    requestTimeout: 15000,
    responseTimeout: 15000,

    expose: {
      chopsticks_url: 'ws://localhost:8000',
      app_name: '[TEST] Kusama Society',
    },
  },
});
