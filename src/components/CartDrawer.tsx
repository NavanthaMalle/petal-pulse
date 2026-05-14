'use client';

import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { CheckoutModal } from './CheckoutModal';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeItem, totalPrice } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-blush dark:bg-emerald-950 shadow-2xl z-[70] flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-emerald-900/10 dark:border-white/10">
                <h2 className="font-playfair text-2xl font-bold text-emerald-900 dark:text-blush">Your Cart</h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-emerald-900 dark:text-blush hover:bg-emerald-900/10 dark:hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <AnimatePresence>
                  {items.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center text-emerald-900/60 dark:text-blush/60 mt-20"
                    >
                      Your cart is weightless. Add some blooms!
                    </motion.div>
                  ) : (
                    items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex gap-4 bg-white/60 dark:bg-emerald-900/40 p-4 rounded-2xl shadow-sm"
                      >
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-semibold text-emerald-900 dark:text-blush">{item.name}</h3>
                            <p className="text-emerald-900/60 dark:text-blush/60 text-sm">{item.category}</p>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-emerald-900 dark:text-gold">${item.price}</span>
                            <div className="flex items-center gap-3 bg-emerald-900/5 dark:bg-white/5 rounded-full px-3 py-1">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="text-emerald-900 dark:text-blush hover:text-emerald-700 dark:hover:text-gold"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="text-sm font-medium w-4 text-center text-emerald-900 dark:text-blush">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="text-emerald-900 dark:text-blush hover:text-emerald-700 dark:hover:text-gold"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="self-start p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {items.length > 0 && (
                <div className="p-6 bg-white/80 dark:bg-emerald-900/80 border-t border-emerald-900/10 dark:border-white/10 backdrop-blur-md">
                  <div className="flex justify-between mb-4 text-emerald-900 dark:text-blush">
                    <span className="font-semibold">Subtotal</span>
                    <span className="font-bold text-xl">${totalPrice}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="w-full bg-emerald-900 dark:bg-gold dark:text-emerald-950 text-white py-4 rounded-full font-semibold hover:bg-emerald-800 dark:hover:bg-gold/80 transition-colors shadow-lg hover:shadow-xl active:scale-[0.98]"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </>
  );
}
