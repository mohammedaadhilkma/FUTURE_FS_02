'use client';

import { StoreProvider } from '@/lib/store';

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StoreProvider>
      {children}
    </StoreProvider>
  );
}
