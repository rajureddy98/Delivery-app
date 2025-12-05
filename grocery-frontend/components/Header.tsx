'use client';
import React from 'react';
export default function Header() {
  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">G</div>
        <div>
          <div className="text-lg font-semibold">Grocery</div>
          <div className="text-sm text-slate-500">Fast local delivery</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg shadow hover:bg-emerald-600 transition">Sign in</button>
        <button className="px-4 py-2 border border-slate-200 rounded-lg bg-white shadow hover:shadow-lg transition">Cart</button>
      </div>
    </header>
  );
}
