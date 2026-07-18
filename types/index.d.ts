// src/types/index.d.ts or global.d.ts
export {}; // This makes the file an external module, which is often required

declare global {
  interface Window {
    snap: Snap; // Use the correct type if available, e.g., 'object' or a specific interface
  }
}
