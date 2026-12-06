import { effectiveSections } from './layout.js';
import type { MusicPreset, TemplateLayout } from './layout.js';

/** Repair only the music configuration, preserving every existing preset/index and other snapshot field. */
export function withPromoMusic(layout: TemplateLayout, library: MusicPreset[]): TemplateLayout {
  if (!layout.musik?.allowed) return layout;
  if (!Array.isArray(layout.musik.presets) || !Array.isArray(layout.sections)) throw new Error('Invalid promo music snapshot');
  const ids = new Set(layout.musik.presets.flatMap(preset => preset.id ? [preset.id] : []));
  const additions = library.filter(preset => {
    if (!preset.id || ids.has(preset.id)) return false;
    ids.add(preset.id);
    return true;
  });
  return {
    ...layout,
    musik: { ...layout.musik, presets: [...layout.musik.presets, ...additions] },
    sections: effectiveSections(layout, {}),
  };
}
