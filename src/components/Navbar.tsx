import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg p-1.5">
            <img src={logo} alt="Logo Nusantara Karya" className="h-full w-full object-contain" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">JUEN KARYA</span>
            <span className="block text-[10px] font-semibold tracking-widest text-amber-600 uppercase">Arsitektur & Konstruksi</span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#tentang" className="text-sm font-medium text-slate-600 transition-colors hover:text-amber-600">
            Tentang Kami
          </a>
          <a href="#layanan" className="text-sm font-medium text-slate-600 transition-colors hover:text-amber-600">
            Layanan
          </a>
          <a href="#proyek" className="text-sm font-medium text-slate-600 transition-colors hover:text-amber-600">
            Proyek
          </a>
          <a href="#kontak" className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700">
            Minta Penawaran
          </a>
        </nav>
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden" aria-label="Toggle Menu">
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            <a href="#tentang" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Tentang Kami
            </a>
            <a href="#layanan" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Layanan
            </a>
            <a href="#proyek" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Proyek
            </a>
            <a href="#kontak" onClick={() => setMenuOpen(false)} className="rounded-lg bg-amber-600 px-4 py-2.5 text-center text-sm font-semibold text-white">
              Minta Penawaran
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
