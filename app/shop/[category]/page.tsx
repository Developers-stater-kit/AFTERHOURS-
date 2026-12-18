import React, { Suspense } from 'react';
import { getProductsByCategory } from '@/utils/data-content';
import { CollectionClient } from './CollectionClient';

export default async function ShopCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const products = getProductsByCategory(category);

  return (
    <Suspense fallback={<div className="container" style={{ paddingTop: '120px' }}>Loading…</div>}>
      <CollectionClient category={category} initialProducts={products} />
    </Suspense>
  );
}
