/** @jest-environment node */
const getClientEnvironment = jest.requireActual('../../../config/env')

it('excludes legacy Pinata credentials even when the build host sets them', () => {
  const original = { ...process.env }
  try {
    process.env.REACT_APP_PINATA_API_KEY = 'test-only-key'
    process.env.REACT_APP_PINATA_API_SECRET = 'test-only-secret'
    process.env.PINATA_API_KEY = 'server-only-key'
    process.env.PINATA_API_SECRET = 'server-only-secret'
    const { raw, stringified } = getClientEnvironment('')
    expect(raw).not.toHaveProperty('REACT_APP_PINATA_API_KEY')
    expect(raw).not.toHaveProperty('REACT_APP_PINATA_API_SECRET')
    expect(JSON.stringify(stringified)).not.toMatch(/test-only|server-only/)
  } finally {
    process.env = original
  }
})

export {}
