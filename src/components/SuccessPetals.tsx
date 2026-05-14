'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const PetalIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 22C12 22 4 16 4 10C4 6 7 2 12 2C17 2 20 6 20 10C20 16 12 22 12 22Z" />
  </svg>
);

export function SuccessPetals() {
  const [petals, setPetals] = useState<{ id: number; left: string; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate 20 petals with random properties
    const newPetals = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2, // 3-5 seconds
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -50, x: 0, rotate: 0, opacity: 1 }}
          animate={{ 
            y: '120vh', 
            x: Math.random() * 100 - 50, // drift left/right
            rotate: 360 + Math.random() * 360,
            opacity: [1, 1, 0] 
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            ease: "linear"
          }}
          className="absolute text-pink-300 w-6 h-6"
          style={{ left: petal.left }}
        >
          <PetalIcon className="w-full h-full drop-shadow-sm" />
        </motion.div>
      ))}
    </div>
  );
}
