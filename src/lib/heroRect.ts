/**
 * The rectangle a project's lead image occupies at the top of its detail page: the whole viewport.
 * Shared by the CSS of the page hero and the JS of the frame → page transition so they line up exactly.
 */
export const HERO_FRAME_CSS = { inset: 0 } as const;

export function heroFrameRect() {
  return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
}
