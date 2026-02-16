import { Buffer as BufferPolyfill } from 'buffer'

// Polyfill for Buffer fot asset-sdk package
globalThis.Buffer = BufferPolyfill

// // @TODO: use another approach to prevent double tap
// export function createDoubleTapPreventer(timeout_ms: number): (e: TouchEvent) => void {
//   let dblTapTimer: ReturnType<typeof setTimeout> | null = null
//   let dblTapPressed = false

//   return function (e: TouchEvent): void {
//     if (dblTapTimer !== null) {
//       clearTimeout(dblTapTimer)
//     }
//     if (dblTapPressed) {
//       e.preventDefault()
//       dblTapPressed = false
//     } else {
//       dblTapPressed = true
//       dblTapTimer = setTimeout(() => {
//         dblTapPressed = false
//       }, timeout_ms)
//     }
//   }
// }

// // fixes safari magnifier glass from appearing
// document.addEventListener('touchstart', createDoubleTapPreventer(500), { passive: false })

document.addEventListener('dblclick', () => {
  // This no-op event listener is needed to prevent WebKit's "double-tap to
  // scroll" functionality, which is an anti-feature as far as our tap-driven
  // ebook reader app is concerned.
  //
  // The WebKit team told us in 2015 that we can opt out of it by either:
  // 1) adding 'user-scalable=no to the viewport ‹meta> tag, or;
  // 2) setting 'touch-action: pan-x pan-y' in CSS.
  // https://webkit.org/blog/5610/more-responsive-tapping-on-ios/
  //
  // ... But in practice in 2025, iOS Safari just ignores both of these. So here
  // we are, handling it in JavaScript like a chump.
  //
  // Why is this event handler empty, though? Surely we need to do something
  // like call event.preventDefault() in here, you cry. Well, no, actually. The
  // mere *presence* of a dblclick listener on the document triggers some
  // unexplained codepath in WebKit that abrogates the scrolling.
})
