'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '@/data/products';

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, e?: React.MouseEvent) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  totalItems: number;
  totalPrice: number;
}

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingItem, setFlyingItem] = useState<{ product: Product; start: { x: number, y: number } } | null>(null);

  const addItem = (product: Product, e?: React.MouseEvent) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    if (e) {
      setFlyingItem({ product, start: { x: e.clientX, y: e.clientY } });
      setTimeout(() => setFlyingItem(null), 800); // Wait for animation
    } else {
      setIsCartOpen(true);
    }
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        isCartOpen,
        setIsCartOpen,
        totalItems,
        totalPrice,
      }}
    >
      {children}
      <AnimatePresence>
        {flyingItem && (
          <motion.div
            initial={{ 
              position: 'fixed',
              left: flyingItem.start.x - 40, 
              top: flyingItem.start.y - 40,
              scale: 1,
              opacity: 1,
              zIndex: 9999
            }}
            animate={{ 
              // Approximate cart icon position (top right)
              left: window.innerWidth - 80,
              top: 30,
              scale: 0.2,
              opacity: 0.5
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.2 }}
            className="pointer-events-none w-20 h-20 rounded-xl overflow-hidden shadow-2xl"
          >
            <Image src={flyingItem.product.image} alt="Flying" fill className="object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
