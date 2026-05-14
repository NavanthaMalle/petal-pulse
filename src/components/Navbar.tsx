'use client';

import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto glass rounded-full px-6 py-3 flex justify-between items-center">
        <Link href="/" className="font-playfair text-2xl font-bold text-emerald-900 tracking-wide">
          Petal & Pulse
        </Link>
        <div className="flex items-center gap-6">
          <Link href="#shop" className="text-emerald-900/80 hover:text-emerald-900 transition-colors">
            Shop
          </Link>
          <Link href="#about" className="text-emerald-900/80 hover:text-emerald-900 transition-colors">
            Our Story
          </Link>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-emerald-900 hover:bg-emerald-900/10 rounded-full transition-colors"
            id="nav-cart-icon"
          >
            <ShoppingBag className="w-6 h-6" />
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 bg-gold text-emerald-900 text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full"
              >
                {totalItems}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
