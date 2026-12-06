import { z } from 'zod';

const sourceSchema = z.object({
  url: z.string().max(700).regex(/^(?:https:\/\/[^\s"'()]+|source-asset:\/\/[a-z0-9-]+\.(?:webp|png|avif))$/),
  storageKey: z.string().regex(/^templates\/[a-z0-9-]{2,80}\/v[1-9]\d*\/[a-z0-9-]+\.(webp|png|avif)$/),
  contentType: z.enum(['image/webp', 'image/png', 'image/avif']),
  width: z.number().int().min(1).max(12000), height: z.number().int().min(1).max(12000),
  sizeBytes: z.number().int().positive().max(12 * 1024 * 1024),
  sha256: z.string().regex(/^[a-f0-9]{64}$/),
}).strict();

export const designAssetsSchema = z.object({
  schemaVersion: z.literal(1), designId: z.string().regex(/^[a-z0-9-]{2,80}$/),
  assets: z.record(z.string().regex(/^[a-z0-9-]{2,100}$/), sourceSchema).refine(assets => Object.keys(assets).length <= 100, 'Too many design assets'),
}).strict().superRefine((manifest, ctx) => {
  for (const [id, source] of Object.entries(manifest.assets)) {
    if (!source.storageKey.startsWith(`templates/${manifest.designId}/`)) ctx.addIssue({ code: 'custom', path: ['assets', id], message: 'Asset key belongs to a different design' });
    const extension = source.storageKey.split('.').at(-1);
    if (source.contentType !== `image/${extension}`) ctx.addIssue({ code: 'custom', path: ['assets', id], message: 'Asset content type does not match its key' });
    if (source.url.startsWith('source-asset://') && source.url !== `source-asset://${id}.${extension}`) ctx.addIssue({ code: 'custom', path: ['assets', id], message: 'Source reference must match its asset ID' });
    if (source.url.startsWith('https://') && (new URL(source.url).username || new URL(source.url).password)) ctx.addIssue({ code: 'custom', path: ['assets', id], message: 'Asset URL must not contain credentials' });
  }
});
export type DesignAssets = z.infer<typeof designAssetsSchema>;
