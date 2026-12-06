import { describe, expect, it, vi } from 'vitest';
import { catalogOrderSchema, templateUpdateSchema } from './admin.dto.js';
import { saveCatalogOrder } from './catalog-order.js';
import type { PrismaService } from '../prisma/prisma.service.js';

describe('catalog ordering', () => {
  it('validates unique nonempty IDs and bounded nullable positions', () => {
    for (const templateIds of [[], ['a', 'a'], ['../bad']]) expect(catalogOrderSchema.safeParse({ templateIds }).success).toBe(false);
    expect(catalogOrderSchema.parse({ templateIds: ['a', 'b'] }).templateIds).toEqual(['a', 'b']);
    for (const catalogOrder of [-1, 10000, 1.5, '2']) expect(templateUpdateSchema.safeParse({ catalogOrder }).success).toBe(false);
    for (const catalogOrder of [null, 0, 9999]) expect(templateUpdateSchema.parse({ catalogOrder })).toEqual({ catalogOrder });
    expect(templateUpdateSchema.parse({ price: 75000 })).not.toHaveProperty('catalogOrder');
  });
  function fixture() {
    const update = vi.fn().mockResolvedValue({});
    const tx = { template: { findMany: vi.fn().mockResolvedValue([{ id: 'a' }, { id: 'b' }]), update } };
    const transaction = vi.fn(async (fn: (value: typeof tx) => Promise<unknown>) => fn(tx));
    return { prisma: { $transaction: transaction } as unknown as PrismaService, update, transaction };
  }
  it('updates only positions in a serializable transaction', async () => {
    const { prisma, update, transaction } = fixture();
    await expect(saveCatalogOrder(prisma, ['b', 'a'])).resolves.toEqual({ updated: 2 });
    expect(update.mock.calls).toEqual([[{ where: { id: 'b' }, data: { catalogOrder: 0 } }], [{ where: { id: 'a' }, data: { catalogOrder: 1 } }]]);
    expect(transaction).toHaveBeenCalledWith(expect.any(Function), { isolationLevel: 'Serializable', timeout: 30000 });
  });
  it.each([['a'], ['a', 'missing'], ['a', 'a'], ['a', 'b', 'extra']])('rejects stale, incomplete or invalid sets before writing: %j', async (...ids) => {
    const { prisma, update } = fixture();
    await expect(saveCatalogOrder(prisma, ids)).rejects.toThrow('Muat ulang');
    expect(update).not.toHaveBeenCalled();
  });
});
