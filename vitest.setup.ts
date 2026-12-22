import { vi } from 'vitest'

// Polyfill ResizeObserver untuk jsdom (digunakan StickyActionBar)
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}

// Polyfill scrollIntoView untuk HTMLElement di jsdom
if (typeof globalThis.HTMLElement !== 'undefined' && typeof HTMLElement.prototype.scrollIntoView === 'undefined') {
  HTMLElement.prototype.scrollIntoView = function () {}
}