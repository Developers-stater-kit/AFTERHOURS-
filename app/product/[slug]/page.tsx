import React from 'react';
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/utils/data-content';
import { ProductClient } from '@/components/product/ProductClient';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return <ProductClient product={product} />;
}
