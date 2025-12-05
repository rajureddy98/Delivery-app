'use client';
import React from 'react';
import { motion } from 'framer-motion';

export default function ProductCard({ product }: { product: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-4 bg-white rounded-2xl shadow-md hover:shadow-xl border border-transparent hover:border-slate-100"
    >
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-50 rounded-lg flex items-center justify-center text-2xl font-bold text-amber-700">
          🥛
        </div>
        <div className="flex-1">
          <div className="font-semibold text-lg">{product.name}</div>
          <div className="text-sm text-slate-500 mt-1 line-clamp-2">{product.description}</div>
          <div className="mt-3 flex items-center justify-between">
            <div className="text-xl font-bold">{product.price.toFixed(2)} {product.currency}</div>
            <button className="px-3 py-1 bg-sky-600 text-white rounded-full hover:bg-sky-700 transition">Add</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
