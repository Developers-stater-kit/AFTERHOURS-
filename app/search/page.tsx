import React, { Suspense } from 'react';
import { SearchClient } from './SearchClient';

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container" style={{ paddingTop: '120px' }}>Loading…</div>}>
      <SearchClient />
    </Suspense>
  );
}
