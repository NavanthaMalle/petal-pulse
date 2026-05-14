'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from './ProductCard';
import { Filter } from 'lucide-react';

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(300);

  const categories = Array.from(new Set(products.map(p => p.category)));

  const filteredProducts = products.filter(product => {
    const matchCategory = selectedCategory ? product.category === selectedCategory : true;
    const matchPrice = product.price <= maxPrice;
    return matchCategory && matchPrice;
  });

  return (
    <section id="shop" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-emerald-900 dark:text-blush mb-4">
            Curated Collections
          </h2>
          <p className="text-emerald-900/60 dark:text-blush/60 max-w-lg">
            Filter by occasion to find the perfect expression of your sentiments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 bg-white/50 dark:bg-emerald-950/50 backdrop-blur-md p-4 rounded-2xl border border-emerald-900/10 dark:border-white/10 shadow-sm w-full md:w-auto">
          <div className="flex items-center gap-2 text-emerald-900 dark:text-blush mr-4">
            <Filter className="w-5 h-5" />
            <span className="font-medium">Filter</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === null 
                  ? 'bg-emerald-900 dark:bg-gold dark:text-emerald-950 text-white' 
                  : 'bg-emerald-900/5 dark:bg-white/5 text-emerald-900 dark:text-blush/80 hover:bg-emerald-900/10 dark:hover:bg-white/10'
              }`}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category 
                    ? 'bg-emerald-900 dark:bg-gold dark:text-emerald-950 text-white' 
                    : 'bg-emerald-900/5 dark:bg-white/5 text-emerald-900 dark:text-blush/80 hover:bg-emerald-900/10 dark:hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 ml-auto md:ml-4 pl-4 border-l border-emerald-900/20 dark:border-white/20">
            <label className="text-sm font-medium text-emerald-900 dark:text-blush whitespace-nowrap">
              Max Price: ${maxPrice}
            </label>
            <input 
              type="range" 
              min="50" 
              max="300" 
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-emerald-900 dark:accent-gold w-24 md:w-32"
            />
          </div>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        <AnimatePresence>
          {filteredProducts.map((product, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={product.id}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
          {filteredProducts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <p className="text-emerald-900/50 dark:text-blush/50 text-xl font-medium">No arrangements found in this range.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
