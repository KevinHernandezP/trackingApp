declare global {
  interface Window {
    dataLayer: unknown[]
  }
}

window.dataLayer = window.dataLayer || []

export {}