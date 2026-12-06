'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { DesignAssets } from '@/lib/types';
import { createTemplateAssetResolver } from '@/lib/design-assets';

const AssetsContext = createContext(createTemplateAssetResolver());
export function TemplateAssetsProvider({ manifest, allowFallback = true, children }: { manifest?: DesignAssets; allowFallback?: boolean; children: ReactNode }) {
  const resolver = useMemo(() => createTemplateAssetResolver(manifest, allowFallback), [manifest, allowFallback]);
  return <AssetsContext.Provider value={resolver}>{children}</AssetsContext.Provider>;
}
export const useTemplateAssets = () => useContext(AssetsContext);
