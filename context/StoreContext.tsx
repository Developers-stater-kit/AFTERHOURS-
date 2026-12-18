'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  type CartItem,
  computeSubtotal,
  countCartItems,
  loadCartFromStorage,
  makeCartLineId,
  saveCartToStorage,
} from '@/lib/cart';
import { TIME_MAP } from '@/utils/data-content';

export type ChapterState = {
  id: string;
  time: string;
  label: string;
  theme: 'bone' | 'charcoal' | 'ink';
};

export type TransitionState = {
  active: boolean;
  title: string;
  image: string;
  rect: { left: number; top: number; width: number; height: number } | null;
};

type StoreContextValue = {
  items: CartItem[];
  newestLineId: string | null;
  totalCount: number;
  subtotalLabel: string;
  menuOpen: boolean;
  searchOpen: boolean;
  cartOpen: boolean;
  addedItem: CartItem | null;
  activeChapter: ChapterState;
  announcement: string;
  transition: TransitionState;
  setMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setCartOpen: (open: boolean) => void;
  setActiveChapter: (chapter: ChapterState) => void;
  announce: (message: string) => void;
  addToCart: (item: Omit<CartItem, 'id' | 'quantity'>, qty?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  dismissAddedPanel: () => void;
  triggerPageTransition: (title: string, image: string, rect: DOMRect | null) => void;
  clearPageTransition: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [newestLineId, setNewestLineId] = useState<string | null>(null);
  const [menuOpen, setMenuOpenState] = useState(false);
  const [searchOpen, setSearchOpenState] = useState(false);
  const [cartOpen, setCartOpenState] = useState(false);
  const [addedItem, setAddedItem] = useState<CartItem | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [activeChapter, setActiveChapter] = useState<ChapterState>(TIME_MAP.chapters[0]);
  const [transition, setTransition] = useState<TransitionState>({
    active: false,
    title: '',
    image: '',
    rect: null,
  });

  useEffect(() => {
    setItems(loadCartFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveCartToStorage(items);
    }
  }, [items, hydrated]);

  useEffect(() => {
    const locked = menuOpen || cartOpen || searchOpen;
    document.body.setAttribute('data-scroll-locked', locked ? 'true' : 'false');
  }, [menuOpen, cartOpen, searchOpen]);

  useEffect(() => {
    if (!addedItem) return;
    const timer = window.setTimeout(() => setAddedItem(null), 6000);
    return () => window.clearTimeout(timer);
  }, [addedItem]);

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    window.requestAnimationFrame(() => setAnnouncement(message));
  }, []);

  const setMenuOpen = useCallback((open: boolean) => {
    setMenuOpenState(open);
    if (open) {
      setSearchOpenState(false);
      setCartOpenState(false);
    }
  }, []);

  const setSearchOpen = useCallback((open: boolean) => {
    setSearchOpenState(open);
    if (open) {
      setMenuOpenState(false);
      setCartOpenState(false);
    }
  }, []);

  const setCartOpen = useCallback((open: boolean) => {
    setCartOpenState(open);
    if (open) {
      setMenuOpenState(false);
      setSearchOpenState(false);
      setAddedItem(null);
    }
  }, []);

  const addToCart = useCallback(
    (payload: Omit<CartItem, 'id' | 'quantity'>, qty = 1) => {
      const id = makeCartLineId(payload.slug, payload.colour, payload.size);
      const addedSnapshot: CartItem = { ...payload, id, quantity: qty };
      setItems((prev) => {
        const existing = prev.find((line) => line.id === id);
        if (existing) {
          return prev.map((line) =>
            line.id === id ? { ...line, quantity: line.quantity + qty } : line
          );
        }
        return [addedSnapshot, ...prev];
      });
      setNewestLineId(id);
      setAddedItem(addedSnapshot);
      announce('Added to bag');
    },
    [announce]
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((line) => (line.id === id ? { ...line, quantity: line.quantity + delta } : line))
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setItems((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setNewestLineId(null);
  }, []);

  const dismissAddedPanel = useCallback(() => setAddedItem(null), []);

  const triggerPageTransition = useCallback((title: string, image: string, rect: DOMRect | null) => {
    setTransition({
      active: true,
      title,
      image,
      rect: rect ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : null,
    });
  }, []);

  const clearPageTransition = useCallback(() => {
    setTransition({ active: false, title: '', image: '', rect: null });
  }, []);

  return (
    <StoreContext.Provider
      value={{
        items,
        newestLineId,
        totalCount: countCartItems(items),
        subtotalLabel: computeSubtotal(items),
        menuOpen,
        searchOpen,
        cartOpen,
        addedItem,
        activeChapter,
        announcement,
        transition,
        setMenuOpen,
        setSearchOpen,
        setCartOpen,
        setActiveChapter,
        announce,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        dismissAddedPanel,
        triggerPageTransition,
        clearPageTransition,
      }}
    >
      {children}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
