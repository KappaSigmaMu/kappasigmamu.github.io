const { spawnSync } = require('child_process')
const { existsSync, readFileSync } = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')
const FAILED_TESTS_FILE = path.join(ROOT, 'cypress/.cache/failed-tests.json')
const DEFAULT_KUSAMA_BLOCK_NUMBER = '19596780'

const SUITES = {
  dashboard: 'cypress/e2e/dashboard.cy.ts',
  smoke: 'cypress/e2e/smoke.cy.ts',
  wallet: 'cypress/e2e/wallet-connection.cy.ts',
  bidding: 'cypress/e2e/bidding.cy.ts',
  payouts: 'cypress/e2e/payouts.cy.ts',
  'candidate-voting': 'cypress/e2e/candidate-voting.cy.ts',
  members: 'cypress/e2e/members.cy.ts',
  'membership-claim': 'cypress/e2e/membership-claim.cy.ts',
  'index-selector': 'cypress/e2e/index-selector.cy.ts',
  'user-journeys': 'cypress/e2e/user-journeys.cy.ts',
  'error-handling': 'cypress/e2e/error-handling.cy.ts',
  suspended: 'cypress/e2e/suspended.cy.ts',
  features: 'cypress/e2e/feature-*.cy.ts',
}

function parseArgs(argv) {
  const flags = new Set(['--failed', '--headed', '--video'])
  const positional = []
  let failed = false
  let headed = false
  let video = false

  for (const arg of argv) {
    if (arg === '--failed') failed = true
    else if (arg === '--headed') headed = true
    else if (arg === '--video') video = true
    else if (flags.has(arg)) {
      // reserved for future flags
    } else positional.push(arg)
  }

  return { positional, failed, headed, video }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function loadFailedTests(spec) {
  if (!existsSync(FAILED_TESTS_FILE)) {
    console.error(`No failed-test cache at ${FAILED_TESTS_FILE}. Run the suite first without --failed.`)
    process.exit(1)
  }

  let failedTests
  try {
    failedTests = JSON.parse(readFileSync(FAILED_TESTS_FILE, 'utf8'))
  } catch (error) {
    console.error(`Could not read failed-test cache: ${(error).message}`)
    process.exit(1)
  }

  if (!Array.isArray(failedTests) || failedTests.length === 0) {
    console.error('No failed tests recorded from the last run.')
    process.exit(1)
  }

  if (spec) {
    const pattern = spec.includes('*')
      ? new RegExp(`^${spec.split('*').map(escapeRegex).join('[^/]*')}$`)
      : undefined
    failedTests = failedTests.filter((entry) => pattern ? pattern.test(entry.spec) : entry.spec === spec)
    if (failedTests.length === 0) {
      console.error(`No failed tests recorded for ${spec}.`)
      process.exit(1)
    }
  }

  return failedTests
}

function buildGrepPattern(titles) {
  const uniqueTitles = [...new Set(titles)]
  if (uniqueTitles.length === 1) return escapeRegex(uniqueTitles[0])
  return uniqueTitles.map(escapeRegex).join('|')
}

function buildCypressCommand({ mode, spec, grep, headed }) {
  const parts = []

  if (mode === 'open') {
    parts.push('cypress open')
  } else {
    parts.push('cypress run')
    if (headed) parts.push('--headed')
  }

  if (spec) {
    parts.push(`--spec ${spec}`)
  }

  if (grep) {
    const escapedGrep = grep.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
    parts.push(`--expose grep="${escapedGrep}",grepFilterSpecs=true,grepOmitFiltered=true`)
  }

  return parts.join(' ')
}

function runWithServers(cypressCommand) {
  const escapedCypressCommand = cypressCommand.replace(/"/g, '\\"')
  const withApp = `start-server-and-test start:test:ready http://localhost:3000 "${escapedCypressCommand}"`
  const command = `start-server-and-test chopsticks:test http://localhost:8000 '${withApp}'`
  const kusamaBlockNumber = process.env.KUSAMA_BLOCK_NUMBER ?? DEFAULT_KUSAMA_BLOCK_NUMBER
  const electronLaunchArgs = [
    process.env.ELECTRON_EXTRA_LAUNCH_ARGS,
    '--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist',
  ].filter(Boolean).join(' ')

  return spawnSync(command, {
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      KUSAMA_BLOCK_NUMBER: kusamaBlockNumber,
      ELECTRON_EXTRA_LAUNCH_ARGS: electronLaunchArgs,
    },
  })
}

function printUsage() {
  const suiteNames = Object.keys(SUITES).join(', ')
  console.error(`Usage:
  yarn test:e2e <suite|spec path> [--failed] [--headed] [--video]
  yarn test:e2e all [--failed] [--headed] [--video]
  yarn test:e2e grep "<title substring>" [--failed]
  yarn test:e2e open

Suites: ${suiteNames}

Options:
  --failed   Re-run only tests that failed in the last run (cached in cypress/.cache/failed-tests.json)
  --headed   Run Cypress in headed mode (local debugging)
  --video    Record a video per spec (cypress/videos)
`)
}

function main() {
  const { positional, failed, headed, video } = parseArgs(process.argv.slice(2))
  // Cypress 16 ignores `--config video=…` here because cypress.config.ts sets it; read it from the env instead.
  if (video) process.env.E2E_VIDEO = 'true'

  if (positional.length === 0) {
    printUsage()
    process.exit(1)
  }

  const target = positional[0]

  if (target === 'open') {
    const result = runWithServers(buildCypressCommand({ mode: 'open' }))
    process.exit(result.status ?? 1)
  }

  if (target === 'grep') {
    const grepPattern = positional.slice(1).join(' ').trim()
    if (!grepPattern) {
      console.error('Usage: yarn test:e2e grep "<test title substring>" [--failed]')
      process.exit(1)
    }

    let grep = grepPattern
    if (failed) {
      const failedTests = loadFailedTests()
      const failedTitles = failedTests.map((entry) => entry.title).filter((title) => title.includes(grepPattern))
      if (failedTitles.length === 0) {
        console.error(`No failed tests match grep pattern "${grepPattern}".`)
        process.exit(1)
      }
      grep = buildGrepPattern(failedTitles)
    }

    const result = runWithServers(buildCypressCommand({ mode: 'run', grep }))
    process.exit(result.status ?? 1)
  }

  if (target === 'all') {
    let grep
    if (failed) {
      const failedTests = loadFailedTests()
      grep = buildGrepPattern(failedTests.map((entry) => entry.title))
    }

    const result = runWithServers(buildCypressCommand({ mode: 'run', grep, headed }))
    process.exit(result.status ?? 1)
  }

  const spec = SUITES[target] ?? (target.endsWith('.cy.ts') && existsSync(path.join(ROOT, target)) ? target : undefined)
  if (!spec) {
    console.error(`Unknown e2e suite or spec "${target}".`)
    printUsage()
    process.exit(1)
  }

  let grep
  if (failed) {
    const failedTests = loadFailedTests(spec)
    grep = buildGrepPattern(failedTests.map((entry) => entry.title))
  }

  const result = runWithServers(buildCypressCommand({ mode: 'run', spec, grep, headed }))
  process.exit(result.status ?? 1)
}

main()
