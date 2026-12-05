import type { CSSProperties } from 'react';
import type { DesignAssets } from './types';
import { bundledDesignAssets } from '../components/invitation/bundled-design-assets.generated';

const idsByUrl = new Map(Object.entries(bundledDesignAssets).map(([id, url]) => [url, id]));

export function createTemplateAssetResolver(manifest?: DesignAssets, allowFallback = true) {
  const assetUrl = (url: string): string => {
    const id = idsByUrl.get(url);
    if (!id) return url; // Never rewrite customer media or unrelated template assets.
    const published = manifest?.assets[id]?.url;
    if (published?.startsWith('https://')) return published;
    if (!allowFallback) throw new Error(`Cloud design asset missing: ${id}`);
    return url;
  };
  const assetStyle = (style: CSSProperties): CSSProperties => Object.fromEntries(
    Object.entries(style).map(([key, value]) => [key, typeof value === 'string'
      ? value.replace(/url\(["']?([^"')]+)["']?\)/g, (match, url) => {
        const resolved = assetUrl(url);
        return resolved === url ? match : `url("${resolved}")`;
      }) : value]),
  );
  return { assetUrl, assetStyle };
}
