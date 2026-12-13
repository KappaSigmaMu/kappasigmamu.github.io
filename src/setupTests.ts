// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'
import { TextDecoder, TextEncoder } from 'util'

class ResizeObserver {
  public observe() {}
  public unobserve() {}
  public disconnect() {}
}

Object.assign(globalThis, { TextEncoder, TextDecoder, ResizeObserver })
