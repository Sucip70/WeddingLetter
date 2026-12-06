export const GUESTBOOK_ADDON = {
  code: 'GUEST_BOOK', name: 'Buku Tamu + QR Scan', type: 'FLAT' as const,
  price: 30_000, unit: null,
};

// A small metadata-only packet: no template layouts or other prices are overwritten.
export const GUESTBOOK_RELEASE = {
  schemaVersion: 1, assets: [], localFiles: [],
  entries: [{ kind: 'addOn', id: 'guest-book-qr', data: GUESTBOOK_ADDON }],
};
