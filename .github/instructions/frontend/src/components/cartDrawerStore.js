import React, { createContext, useContext, useMemo, useState } from 'react';

const DrawerCtx = createContext(null);

export function CartDrawerProvider({ children }) {
  const [openState, setOpenState] = useState(false);
  const value = useMemo(() => ({
    isOpen: openState,
    open: () => setOpenState(true),
    close: () => setOpenState(false)
  }), [openState]);

  return <DrawerCtx.Provider value={value}>{children}</DrawerCtx.Provider>;
}

export const useCartDrawer = () => {
  const ctx = useContext(DrawerCtx);
  if (!ctx) throw new Error('useCartDrawer must be used within CartDrawerProvider');
  return ctx;
};
