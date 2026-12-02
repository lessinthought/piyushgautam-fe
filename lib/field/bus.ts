/**
 * The thin line between React and the point field. Components write here;
 * the render loop reads it every frame. No re-renders involved.
 */
export const fieldBus = {
  /** A formation that temporarily takes over the stage (e.g. a hovered row). */
  override: null as null | { id: string },
  /** Bumped when the page's stages may have moved and need re-measuring. */
  dirty: 0,
};
