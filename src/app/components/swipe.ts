/**
 * Touch swipe helper (replaces framer-motion `drag="x"` + `onDragEnd`).
 * Mouse pointers are ignored on purpose: desktop users have the arrow buttons,
 * and a mouse drag would fight with text selection.
 */
export function createSwipe(threshold: number, onLeft: () => void, onRight: () => void) {
  let startX: number | null = null;

  return {
    down(e: PointerEvent) {
      startX = e.pointerType === 'mouse' ? null : e.clientX;
    },
    up(e: PointerEvent) {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (dx < -threshold) onLeft();
      else if (dx > threshold) onRight();
    },
    cancel() {
      startX = null;
    },
  };
}
