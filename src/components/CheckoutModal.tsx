'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { DatePicker } from './DatePicker';
import { SuccessPetals } from './SuccessPetals';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const [step, setStep] = useState(1);
  const [deliveryDate, setDeliveryDate] = useState<Date | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const { totalPrice } = useCart();

  const handleNext = () => setStep((s) => Math.min(3, s + 1));
  const handlePrev = () => setStep((s) => Math.max(1, s - 1));

  const handleComplete = () => {
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
      // Reset after close animation
      setTimeout(() => {
        setStep(1);
        setIsSuccess(false);
        setDeliveryDate(null);
      }, 500);
    }, 5000); // Close after 5 seconds of petals
  };

  const variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && !isSuccess && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]"
            />
            <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-blush w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col"
              >
                <div className="flex items-center justify-between p-6 border-b border-emerald-900/10 bg-white/50">
                  <h2 className="font-playfair text-2xl font-bold text-emerald-900">
                    {step === 1 && "Your Details"}
                    {step === 2 && "Shipping"}
                    {step === 3 && "Payment"}
                  </h2>
                  <button onClick={onClose} className="p-2 text-emerald-900 hover:bg-emerald-900/10 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 flex-1 relative min-h-[400px]">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div key="step1" variants={variants} initial="initial" animate="animate" exit="exit" className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-emerald-900 mb-1">Full Name</label>
                          <input type="text" className="w-full px-4 py-3 rounded-xl border border-emerald-900/20 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-900/50" placeholder="Jane Doe" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-emerald-900 mb-1">Email Address</label>
                          <input type="email" className="w-full px-4 py-3 rounded-xl border border-emerald-900/20 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-900/50" placeholder="jane@example.com" />
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="step2" variants={variants} initial="initial" animate="animate" exit="exit" className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-emerald-900 mb-1">Delivery Address</label>
                          <textarea className="w-full px-4 py-3 rounded-xl border border-emerald-900/20 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-900/50 resize-none h-24" placeholder="123 Luxury Lane..." />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-emerald-900 mb-2">Select Delivery Date</label>
                          <DatePicker value={deliveryDate} onChange={setDeliveryDate} />
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="step3" variants={variants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl border border-emerald-900/10 text-center">
                          <p className="text-emerald-900/60 mb-2">Total Amount</p>
                          <p className="text-4xl font-bold text-emerald-900 font-playfair">${totalPrice}</p>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-emerald-900 mb-1">Card Number (Mock)</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-emerald-900/20 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-900/50" placeholder="•••• •••• •••• ••••" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-emerald-900 mb-1">Expiry</label>
                              <input type="text" className="w-full px-4 py-3 rounded-xl border border-emerald-900/20 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-900/50" placeholder="MM/YY" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-emerald-900 mb-1">CVC</label>
                              <input type="text" className="w-full px-4 py-3 rounded-xl border border-emerald-900/20 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-900/50" placeholder="•••" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="p-6 bg-white/80 backdrop-blur-md border-t border-emerald-900/10 flex justify-between">
                  {step > 1 ? (
                    <button onClick={handlePrev} className="px-6 py-3 rounded-full font-medium text-emerald-900 hover:bg-emerald-50 transition-colors flex items-center gap-2">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  ) : <div></div>}
                  
                  {step < 3 ? (
                    <button onClick={handleNext} className="px-8 py-3 rounded-full font-medium bg-emerald-900 text-white hover:bg-emerald-800 transition-colors shadow-md flex items-center gap-2">
                      Continue <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button onClick={handleComplete} className="px-8 py-3 rounded-full font-medium bg-gold text-emerald-900 hover:bg-yellow-500 transition-colors shadow-md flex items-center gap-2">
                      Place Order <CheckCircle2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
      {isSuccess && <SuccessPetals />}
      {isSuccess && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center pointer-events-none">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl text-center pointer-events-auto"
          >
            <CheckCircle2 className="w-16 h-16 text-emerald-900 mx-auto mb-4" />
            <h2 className="font-playfair text-3xl font-bold text-emerald-900 mb-2">Order Confirmed</h2>
            <p className="text-emerald-900/70">Your luxurious blooms are on their way.</p>
          </motion.div>
        </div>
      )}
    </>
  );
}
