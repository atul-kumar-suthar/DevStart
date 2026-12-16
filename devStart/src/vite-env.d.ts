
/// <reference types="vite/client" />

interface Window {
  desktop: {
    platform: string
    versions: {
      node: string
      chrome: string
      electron: string
    }
  }
}
