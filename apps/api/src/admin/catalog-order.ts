import { ConflictException } from '@nestjs/common';
import type { PrismaService } from '../prisma/prisma.service.js';

export async function saveCatalogOrder(prisma: PrismaService, templateIds: string[]) {
  return prisma.$transaction(async (tx) => {
    const published = await tx.template.findMany({ where: { status: 'PUBLISHED' }, select: { id: true } });
    const ids = new Set(templateIds);
    if (ids.size !== templateIds.length || published.length !== ids.size || published.some(row => !ids.has(row.id))) {
      throw new ConflictException('Daftar template berubah. Muat ulang halaman sebelum menyimpan urutan.');
    }
    for (const [catalogOrder, id] of templateIds.entries()) {
      await tx.template.update({ where: { id }, data: { catalogOrder } });
    }
    return { updated: templateIds.length };
  }, { isolationLevel: 'Serializable', timeout: 30000 });
}
