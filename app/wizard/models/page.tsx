'use client'

import { Suspense } from 'react';
import { ModelsContent } from './ModelsContent';

export default function ModelsScreen() {
  return (
    <Suspense fallback={<div style={{ padding: '20px' }}>Loading...</div>}>
      <ModelsContent />
    </Suspense>
  );
}
