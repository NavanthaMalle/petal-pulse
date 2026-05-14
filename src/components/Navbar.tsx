'use client';

import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/#shop') return pathname === '/'; // Rough check for shop
    return pathname === path;
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto glass rounded-full px-6 py-3 flex justify-between items-center">
        <Link href="/" className="font-playfair text-2xl font-bold text-emerald-900 dark:text-blush tracking-wide">
          Petal & Pulse
        </Link>
        <div className="flex items-center gap-6">
          <ThemeToggle />
          <Link 
            href="/#shop" 
            className={`transition-all ${isActive('/#shop') ? 'text-emerald-900 dark:text-gold font-medium' : 'text-emerald-900/80 dark:text-blush/80 hover:text-emerald-900 dark:hover:text-blush'}`}
          >
            Shop
          </Link>
          <Link 
            href="/about" 
            className={`transition-all relative ${isActive('/about') ? 'text-emerald-900 dark:text-gold font-medium' : 'text-emerald-900/80 dark:text-blush/80 hover:text-emerald-900 dark:hover:text-blush'}`}
          >
            Our Story
            {isActive('/about') && (
              <motion.div layoutId="nav-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold rounded-full" />
            )}
          </Link>
          <Link 
            href="/contact" 
            className={`transition-all relative ${isActive('/contact') ? 'text-emerald-900 dark:text-gold font-medium' : 'text-emerald-900/80 dark:text-blush/80 hover:text-emerald-900 dark:hover:text-blush'}`}
          >
            Contact
            {isActive('/contact') && (
              <motion.div layoutId="nav-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold rounded-full" />
            )}
          </Link>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-emerald-900 dark:text-blush hover:bg-emerald-900/10 dark:hover:bg-blush/10 rounded-full transition-colors ml-2"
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
