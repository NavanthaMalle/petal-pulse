'use client';

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';
import { useEffect } from 'react';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 40; // Max 20px movement
      const y = (e.clientY / innerHeight - 0.5) * 40;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-900/5 dark:bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 dark:bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ y, opacity }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-emerald-900/20 dark:border-white/20 bg-emerald-900/5 dark:bg-white/5 text-emerald-900 dark:text-blush text-sm font-medium tracking-wide"
          >
            The Art of Gifting
          </motion.div>
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-emerald-900 dark:text-blush leading-tight">
            Weightless <br/>
            <span className="italic font-light text-emerald-900/80 dark:text-blush/80">Elegance</span>
          </h1>
          <p className="text-lg md:text-xl text-emerald-900/70 dark:text-blush/70 max-w-md leading-relaxed">
            Discover our curated collection of premium floral arrangements, designed to defy gravity and elevate your senses.
          </p>
          <div className="pt-4">
            <button className="px-8 py-4 bg-emerald-900 dark:bg-gold dark:text-emerald-950 text-white rounded-full font-medium tracking-wide hover:bg-emerald-800 dark:hover:bg-gold/80 transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1 transform active:scale-95 duration-200">
              Explore Collection
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ x: smoothX, y: smoothY }}
          className="relative h-[600px] w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-900/20"
        >
          <Image
            src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Luxury Floral Arrangement"
            fill
            className="object-cover scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
