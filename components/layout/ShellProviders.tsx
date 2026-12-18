'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { StoreProvider } from '@/context/StoreContext';
import { NavBar } from '@/components/nav/NavBar';
import { initDesktopSmoothScroll } from '@/lib/lenis';
import { loadGsap } from '@/lib/gsap';

const ShutterMenu = dynamic(
  () => import('@/components/nav/ShutterMenu').then((m) => m.ShutterMenu),
  { ssr: false }
);
const SearchPanel = dynamic(
  () => import('@/components/search/SearchPanel').then((m) => m.SearchPanel),
  { ssr: false }
);
const CartDrawer = dynamic(
  () => import('@/components/cart/CartDrawer').then((m) => m.CartDrawer),
  { ssr: false }
);
const AddedPanel = dynamic(
  () => import('@/components/cart/AddedPanel').then((m) => m.AddedPanel),
  { ssr: false }
);
const PageTransition = dynamic(
  () => import('@/components/ui/PageTransition').then((m) => m.PageTransition),
  { ssr: false }
);

export function ShellProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    initDesktopSmoothScroll().then((fn) => {
      cleanup = fn;
    });
    return () => {
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      loadGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    }, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <StoreProvider>
      <a href="#main-content" className="skip-link meta">
        Skip to content
      </a>
      <NavBar />
      <ShutterMenu />
      <SearchPanel />
      <CartDrawer />
      <AddedPanel />
      <PageTransition />
      <main id="main-content">{children}</main>
    </StoreProvider>
  );
}
