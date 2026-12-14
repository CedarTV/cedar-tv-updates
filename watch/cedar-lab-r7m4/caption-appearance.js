// Browser subtitle appearance. Every value is a closed choice that maps to a fixed rule in
// caption-appearance.css. Nothing is typed, interpolated or evaluated, and "browser" leaves the
// browser's own caption style untouched, so existing viewers see no change until they choose.
// Backdrop and Opacity are not offered here: Chromium ignores author background on ::cue, so they
// stay App only rather than showing a control that does nothing. Italic, Edge/Backdrop colour,
// Window backdrop and Presets are native-only too.
export const captionAppearanceSchema = {
  captionFont: ['browser', [['browser', 'Browser Default'], ['system', 'System'],
    ['serif', 'Serif'], ['monospace', 'Monospace']]],
  captionWeight: ['browser', [['browser', 'Browser Default'], ['light', 'Light'], ['regular', 'Regular'],
    ['medium', 'Medium'], ['semibold', 'Semibold'], ['bold', 'Bold']]],
  captionEdge: ['browser', [['browser', 'Browser Default'], ['none', 'None'], ['outline', 'Outline'],
    ['dropShadow', 'Drop Shadow'], ['outlineShadow', 'Outline + Shadow']]],
  captionEdgeThickness: ['medium', [['fine', 'Fine'], ['thin', 'Thin'], ['medium', 'Medium'], ['thick', 'Thick']]]
};

export const captionAppearanceFields = Object.keys(captionAppearanceSchema);

// Values for <html data-*> attributes read by caption-appearance.css.
export function captionStateDataset(prefs) {
  return Object.fromEntries(captionAppearanceFields.map(field => [field, String(prefs[field])]));
}

// Thickness only matters when the edge is an outline (Outline or Outline + Shadow).
export function captionControlStates(prefs) {
  const outlined = prefs.captionEdge === 'outline' || prefs.captionEdge === 'outlineShadow';
  return { captionEdgeThickness: !outlined };
}
