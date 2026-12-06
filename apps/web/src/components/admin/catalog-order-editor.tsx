'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Alert, Button } from '../ui';
import { api, errorMessage } from '@/lib/client-api';
import { GROUP_LABEL } from '@/lib/catalog';
import type { ThemeGroup } from '@/lib/types';

export interface CatalogOrderItem { key: string; name: string; group: string; templateIds: string[] }

export function moveCatalogItem(items: CatalogOrderItem[], index: number, offset: number) {
  const target = index + offset;
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) return items;
  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function CatalogOrderEditor({ initial }: { initial: CatalogOrderItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [savedItems, setSavedItems] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  // Even an unchanged legacy list can be saved to pin its current development order.
  const dirty = items.map(item => item.key).join('|') !== savedItems.map(item => item.key).join('|');
  async function save() {
    setBusy(true); setError(''); setSaved(false);
    try {
      await api('admin/catalog/order', { method: 'POST', body: { templateIds: items.flatMap(item => item.templateIds) } });
      setSavedItems(items); setSaved(true); router.refresh();
    } catch (e) { setError(errorMessage(e)); }
    finally { setBusy(false); }
  }
  return <div className="max-w-3xl space-y-4">
    <p className="text-sm text-ink-soft">Satu baris per tema, mencakup semua paket yang dipublikasikan. Paling atas tampil lebih dahulu, termasuk saat katalog difilter. Simpan tanpa memindahkan baris untuk mengunci susunan saat ini. Perubahan tidak memengaruhi harga atau undangan pelanggan.</p>
    {error && <Alert tone="danger">{error}</Alert>}
    {saved && !dirty && <p role="status" className="text-sm text-ink">Urutan katalog tersimpan.</p>}
    {!items.length && <p>Belum ada template yang dipublikasikan.</p>}
    <ol aria-label="Urutan tema katalog" className="space-y-2">
      {items.map((item, index) => <li key={item.key} className="flex items-center gap-3 rounded-xl border border-line bg-paper p-3">
        <span className="w-7 shrink-0 text-center text-sm text-ink-soft">{index + 1}</span>
        <div className="min-w-0 flex-1"><p className="font-medium">{item.name}</p><p className="text-xs text-ink-soft">{GROUP_LABEL[item.group as ThemeGroup] ?? item.group} · {item.templateIds.length} paket</p></div>
        <div className="flex shrink-0 gap-1">
          <Button type="button" size="sm" variant="secondary" aria-label={`Naikkan ${item.name}`} disabled={busy || index === 0} onClick={() => { setItems(moveCatalogItem(items, index, -1)); setSaved(false); }}>Naik</Button>
          <Button type="button" size="sm" variant="secondary" aria-label={`Turunkan ${item.name}`} disabled={busy || index === items.length - 1} onClick={() => { setItems(moveCatalogItem(items, index, 1)); setSaved(false); }}>Turun</Button>
        </div>
      </li>)}
    </ol>
    <div className="sticky bottom-3 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-paper p-3 shadow-sm">
      <Button type="button" loading={busy} disabled={!items.length} onClick={() => void save()}>Simpan urutan katalog</Button>
      <Button type="button" variant="secondary" disabled={busy || !dirty} onClick={() => { setItems(savedItems); setSaved(false); }}>Batalkan perubahan</Button>
      <Link href="/templates" className="text-sm text-rose underline">Lihat katalog</Link>
    </div>
  </div>;
}
