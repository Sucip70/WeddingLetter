import { describe, expect, it } from 'vitest';
import { ADDON } from '../config/constants.js';
import { PricingService } from './pricing.service.js';
import { GUESTBOOK_ADDON, GUESTBOOK_RELEASE } from './guestbook-addon.js';
import type { OrderInput } from './pricing.dto.js';

function setup(included = false, installed = true) {
  const service = new PricingService({
    template: { findFirst: async () => ({ id: 'standard', name: 'Standard Test', price: 100_000, includedWeeks: 4, tier: 'STANDARD', category: 'klasik',
      layoutSchema: { theme: { preset: 'rustic' }, sections: ['cover', 'mempelai', 'tanggal_lokasi', ...(included ? ['buku_tamu'] : [])], musik: { allowed: false } } }) },
    addOn: { findMany: async () => Object.values(ADDON).filter(code => installed || code !== ADDON.GUEST_BOOK).map(code => ({ id: code, code, price: code === ADDON.GUEST_BOOK ? 30_000 : 10_000 })) },
  } as never, { libraryFor: async () => [] } as never);
  const input: OrderInput = { templateId: 'standard', weeks: 4, data: {}, media: [], addOns: ['GUEST_BOOK'] };
  return { service, input };
}

describe('Buku Tamu + QR Scan add-on', () => {
  it('charges Rp30k, enables the section and snapshots its entitlement', async () => {
    const { service, input } = setup();
    const prepared = await service.prepareNewOrder(input, { lenient: true });
    expect(prepared.total).toBe(130_000);
    expect(prepared.features.guestbook).toBe(true);
    expect(prepared.sections.some(s => s.id === 'buku_tamu')).toBe(true);
    expect(prepared.quote.lines).toContainEqual({ code: 'GUEST_BOOK', label: 'Buku Tamu + QR Scan', quantity: 1, unitPrice: 30_000, amount: 30_000 });
  });
  it('rejects an extra charge when the template already includes Buku Tamu', async () => {
    const { service, input } = setup(true);
    await expect(service.prepareNewOrder(input, { lenient: true })).rejects.toThrow('sudah termasuk');
    const prepared = await service.prepareNewOrder({ ...input, addOns: [] }, { lenient: true });
    expect(prepared.total).toBe(100_000);
    expect(prepared.sections.some(s => s.id === 'buku_tamu')).toBe(true);
  });
  it('does not break other checkouts before the new master data is published', async () => {
    const { service, input } = setup(false, false);
    await expect(service.prepareNewOrder(input, { lenient: true })).rejects.toThrow('belum diatur');
    const prepared = await service.prepareNewOrder({ ...input, addOns: [] }, { lenient: true });
    expect(prepared.total).toBe(100_000);
    expect(prepared.sections.some(s => s.id === 'buku_tamu')).toBe(false);
  });
  it('ships an isolated add-on packet without templates or assets', () => {
    expect(GUESTBOOK_ADDON.price).toBe(30_000);
    expect(GUESTBOOK_RELEASE.entries).toHaveLength(1);
    expect(GUESTBOOK_RELEASE.entries[0].kind).toBe('addOn');
    expect(GUESTBOOK_RELEASE.assets).toEqual([]);
  });
});
