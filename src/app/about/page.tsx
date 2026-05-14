'use client';

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';
import { useEffect } from 'react';

export default function AboutPage() {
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
      const x = (e.clientX / innerWidth - 0.5) * 40;
      const y = (e.clientY / innerHeight - 0.5) * 40;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-900/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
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
              className="inline-block px-4 py-1.5 rounded-full border border-emerald-900/20 bg-emerald-900/5 text-emerald-900 text-sm font-medium tracking-wide"
            >
              The Artisans
            </motion.div>
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-emerald-900 leading-tight">
              Our <br/>
              <span className="italic font-light text-emerald-900/80">Story</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald-900/70 max-w-md leading-relaxed">
              Born from a passion for defying gravity, we craft botanical experiences that elevate the senses and transform any space into a living masterpiece.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ x: smoothX, y: smoothY }}
            className="relative h-[600px] w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-900/20"
          >
            <Image
              src="/images/artisan-at-work.png"
              alt="Artisan at Work"
              fill
              className="object-cover scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-emerald-900 mb-8">The Philosophy of Florals</h2>
          <p className="text-lg text-emerald-900/70 leading-relaxed">
            At Petal & Pulse, we believe that flowers are more than mere decorations—they are a medium of emotion. Every stem is carefully selected, and every arrangement is meticulously sculpted to capture a moment in time, suspended in perfect equilibrium.
          </p>
          <p className="text-lg text-emerald-900/70 leading-relaxed">
            Our design language speaks in curves and colors, drawing inspiration from the unpredictable yet harmonious beauty of nature itself.
          </p>
        </motion.div>
      </section>

      {/* Sustainability Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/40 backdrop-blur-md rounded-[3rem] p-12 border border-white/50 shadow-xl text-center"
        >
          <h2 className="font-playfair text-4xl font-bold text-emerald-900 mb-6">Sustainable Sourcing</h2>
          <p className="text-lg text-emerald-900/70 leading-relaxed max-w-2xl mx-auto">
            True luxury does not come at the expense of the earth. We partner exclusively with sustainable, fair-trade farms across the globe. From the misty mountains of Ecuador to the fertile valleys of Holland, our blooms are nurtured with respect for both the artisans and the environment.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
