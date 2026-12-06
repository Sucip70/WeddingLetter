import { describe, expect, it } from 'vitest';
import { withPromoMusic } from './promo-music.js';
import { findPreset, normalizeLayout, validateInvitationData } from './layout.js';
import type { MusicPreset } from './layout.js';

const library: MusicPreset[] = [{ id: 'basic-song', name: 'Lagu bawaan', url: 'https://media-staging.weddingletter.id/music/basic.mp3' }];
const snapshot = () => normalizeLayout({ theme: { preset: 'rustic' }, sections: ['cover', 'mempelai', 'tanggal_lokasi', 'galeri'], musik: { allowed: true } });

describe('promo music repair', () => {
  it('adds the library and music picker without selecting a song automatically', () => {
    const original = snapshot(); const before = structuredClone(original);
    const repaired = withPromoMusic(original, library);
    expect(repaired.sections.map(s => s.id)).toEqual(['cover', 'musik', 'mempelai', 'tanggal_lokasi', 'galeri']);
    expect(repaired.musik.presets).toEqual(library);
    expect(repaired.sections.find(s => s.id === 'musik')?.fields).toContainEqual(expect.objectContaining({ key: 'lagu', type: 'song' }));
    expect(original).toEqual(before);
    expect(validateInvitationData(repaired.sections, repaired, {}, undefined, { lenient: true }).data.musik?.lagu).toBeUndefined();
  });
  it('keeps the snapshot design, quota, sections and old preset order intact', () => {
    const original = snapshot();
    original.musik.presets = [{ name: 'Legacy', url: 'https://media-staging.weddingletter.id/music/legacy.mp3' }, { id: 'custom-template', name: 'Template song', url: 'https://media-staging.weddingletter.id/music/template.mp3' }];
    const repaired = withPromoMusic(original, library);
    expect(findPreset(repaired.musik.presets, '0')).toEqual(original.musik.presets[0]);
    expect(findPreset(repaired.musik.presets, 'custom-template')).toEqual(original.musik.presets[1]);
    expect(repaired.theme).toBe(original.theme);
    expect(repaired.galeri).toBe(original.galeri);
    expect(repaired.artwork).toBe(original.artwork);
    expect(repaired.designAssets).toBe(original.designAssets);
  });
  it('is idempotent and keeps the original entry when an ID already exists', () => {
    const original = snapshot(); original.musik.presets = [{ ...library[0], name: 'Snapshot label' }];
    const repaired = withPromoMusic(original, [...library, ...library]);
    expect(repaired.musik.presets).toHaveLength(1);
    expect(repaired.musik.presets[0].name).toBe('Snapshot label');
    expect(withPromoMusic(repaired, library)).toEqual(repaired);
    expect(repaired.sections.filter(s => s.id === 'musik')).toHaveLength(1);
  });
  it('respects templates that disable music and supports an empty library', () => {
    const original = snapshot(); original.musik.allowed = false;
    expect(withPromoMusic(original, library)).toBe(original);
    const repaired = withPromoMusic(snapshot(), []);
    expect(repaired.musik.presets).toEqual([]);
    expect(repaired.sections.some(s => s.id === 'musik')).toBe(true);
  });
  it('allows selecting a preset and changing back to silence through normal validation', () => {
    const repaired = withPromoMusic(snapshot(), library);
    const selected = validateInvitationData(repaired.sections, repaired, { musik: { lagu: 'preset:basic-song' } }, undefined, { lenient: true });
    expect(selected.data.musik.lagu).toBe('preset:basic-song');
    const cleared = validateInvitationData(repaired.sections, repaired, { musik: {} }, undefined, { lenient: true });
    expect(cleared.data.musik?.lagu).toBeUndefined();
  });
});
