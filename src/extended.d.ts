export {}

declare global {
  interface HTMLElement {
    _vDraggableCollisionDestroy?: () => void
  }

  interface Window {
    tinymce: any
  }
}
