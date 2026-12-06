import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui';
import { CatalogOrderEditor } from '@/components/admin/catalog-order-editor';
import { authedFetch } from '@/lib/session';
import { getTemplates, groupByDesign } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Admin — urutan katalog' };

export default async function CatalogOrderPage() {
  // Authenticate before loading the public catalog. The save endpoint is ADMIN-only.
  await authedFetch('/admin/builder-meta', '/admin/templates/order');
  const entries = groupByDesign(await getTemplates());
  const items = entries.map(entry => ({ key: entry.key, name: entry.name, group: entry.group, templateIds: entry.rows.map(row => row.id) }));
  return <>
    <PageHeader title="Urutan katalog" subtitle="Atur posisi tema di /templates. Urutan Home diatur terpisah." />
    <CatalogOrderEditor initial={items} />
  </>;
}
