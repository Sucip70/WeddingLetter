import { describe, expect, it } from 'vitest';
import { effectiveSections, SELECTABLE } from './model';
import type { TemplateDetail } from '@/lib/types';

describe('Buku Tamu add-on in the editor', () => {
  const template = {
    layout: { sections: [{ id: 'cover', title: 'Sampul', fields: [] }], musik: { allowed: false } },
    addOnSections: { GUEST_BOOK: { id: 'buku_tamu', title: 'Buku tamu', fields: [] } },
  } as unknown as TemplateDetail;
  it('is selectable and adds/removes the preview section without changing the template', () => {
    expect(SELECTABLE).toContain('GUEST_BOOK');
    expect(effectiveSections(template, ['GUEST_BOOK']).map(s => s.id)).toEqual(['cover', 'buku_tamu']);
    expect(effectiveSections(template, []).map(s => s.id)).toEqual(['cover']);
    expect(template.layout.sections).toHaveLength(1);
  });
  it('does not duplicate an included Premium section', () => {
    const premium = { ...template, layout: { ...template.layout, sections: [...template.layout.sections, template.addOnSections.GUEST_BOOK] } };
    expect(effectiveSections(premium, ['GUEST_BOOK']).filter(s => s.id === 'buku_tamu')).toHaveLength(1);
  });
});
