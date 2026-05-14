'use client';

import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import React, { useRef } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02, y: -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative bg-white/40 dark:bg-emerald-950/40 backdrop-blur-md rounded-3xl p-4 border border-white/50 dark:border-white/10 shadow-sm hover:shadow-xl transition-all cursor-pointer"
    >
      <div 
        className="relative h-72 w-full rounded-2xl overflow-hidden mb-6"
        style={{ transform: "translateZ(30px)" }} // Pop out effect
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      
      <div style={{ transform: "translateZ(20px)" }}>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-playfair text-xl font-bold text-emerald-900 dark:text-blush">{product.name}</h3>
            <p className="text-emerald-900/60 dark:text-blush/60 text-sm">{product.category}</p>
          </div>
          <span className="font-bold text-lg text-emerald-900 dark:text-gold">${product.price}</span>
        </div>
        
        <p className="text-emerald-900/70 dark:text-blush/70 text-sm mb-6 line-clamp-2">
          {product.description}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            addItem(product, e);
          }}
          className="w-full py-3 rounded-full border border-emerald-900/20 dark:border-white/20 text-emerald-900 dark:text-blush font-medium flex items-center justify-center gap-2 hover:bg-emerald-900 dark:hover:bg-gold dark:hover:text-emerald-950 hover:text-white transition-colors group-hover:border-transparent"
        >
          <Plus className="w-4 h-4" /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
