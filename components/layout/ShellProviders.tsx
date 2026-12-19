'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { StoreProvider, useStore } from '@/context/StoreContext';
import { NavBar } from '@/components/nav/NavBar';
import { initDesktopSmoothScroll } from '@/lib/lenis';
import { refreshScrollTriggerIfLoaded } from '@/lib/gsap';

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
const MouseFollower = dynamic(
  () => import('@/components/ui/MouseFollower').then((m) => m.MouseFollower),
  { ssr: false }
);

function LazyOverlays() {
  const { menuOpen, searchOpen, cartOpen, addedItem, transition } = useStore();
  const [menuLoaded, setMenuLoaded] = useState(false);

  useEffect(() => {
    if (menuOpen) setMenuLoaded(true);
  }, [menuOpen]);

  return (
    <>
      {(menuOpen || menuLoaded) && <ShutterMenu />}
      {searchOpen && <SearchPanel />}
      {cartOpen && <CartDrawer />}
      {addedItem && <AddedPanel />}
      {transition.active && <PageTransition />}
      <MouseFollower />
    </>
  );
}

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
    const id = window.setTimeout(refreshScrollTriggerIfLoaded, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <StoreProvider>
      <a href="#main-content" className="skip-link meta">
        Skip to content
      </a>
      <NavBar />
      <LazyOverlays />
      <main id="main-content">{children}</main>
    </StoreProvider>
  );
}
