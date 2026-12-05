import React, { useState } from 'react';
import { MapPin, Clock, PhoneCall, ShieldCheck, CheckCircle2 } from 'lucide-react';
import logo from '../assets/logo.png';
import villa from '../assets/villa.jpg';
import kafe from '../assets/kafe.jpg';
import kantor from '../assets/kantor.jpg';

type Category = 'Semua' | 'Hunian Pribadi' | 'Komersial' | 'Interior & Renovasi';

const projectsData = [
  {
    title: 'Villa Modern Tropis — Lembang',
    category: 'Hunian Pribadi' as const,
    location: 'Bandung Barat',
    year: '2025',
    image: villa,
  },
  {
    title: 'Kantor Operasional PT Maju Jaya',
    category: 'Komersial' as const,
    location: 'Cianjur',
    year: '2025',
    image: kantor,
  },
  {
    title: 'Renovasi & Interior Kafe Kopi',
    category: 'Interior & Renovasi' as const,
    location: 'Bogor',
    year: '2026',
    image: kafe,
  },
];

const categories: Category[] = ['Semua', 'Hunian Pribadi', 'Komersial', 'Interior & Renovasi'];

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Semua');

  const filteredProjects = selectedCategory === 'Semua' ? projectsData : projectsData.filter((item) => item.category === selectedCategory);

  return (
    <>
      <section id="proyek" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-widest text-amber-600 uppercase">Portofolio Proyek</span>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">Hasil Pengerjaan Terbaru</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${selectedCategory === cat ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {filteredProjects.map((proj, idx) => (
              <div key={idx} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img src={proj.image} alt={proj.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <span className="absolute top-3 left-3 rounded-md bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">{proj.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                    <span>{proj.location}</span>
                    <span>Tahun {proj.year}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">{proj.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="kontak" className="bg-slate-900 pt-16 pb-12 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg p-1.5">
                  <img src={logo} alt="Logo Nusantara Karya" className="h-full w-full object-contain" />
                </div>
                <span className="text-lg font-extrabold text-white">JUEN KARYA</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">Kontraktor umum dan konsultan arsitektur berizin resmi. Mengutamakan ketepatan waktu, kualitas material SNI, dan transparansi anggaran.</p>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Terdaftar & Bersertifikat Resmi</span>
              </div>
            </div>

            <div className="space-y-3.5 text-sm">
              <h4 className="font-bold text-white">Informasi Kantor</h4>
              <p className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>Jl. Raya Bandung No. 124, Jawa Barat</span>
              </p>
              <p className="flex items-center gap-2.5 text-slate-400">
                <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                <span>Senin – Sabtu: 08.00 – 17.00 WIB</span>
              </p>
              <p className="flex items-center gap-2.5 text-slate-400">
                <PhoneCall className="h-4 w-4 shrink-0 text-amber-500" />
                <span>0812-0000-0000 (Kantor Pusat)</span>
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6">
              <h4 className="font-bold text-white">Jadwalkan Konsultasi</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">Diskusikan rencana pembangunan atau renovasi Anda bersama tim arsitek kami.</p>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-500" />
                  <span>Gratis Konsultasi & Survey Awal</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-500" />
                  <span>Estimasi Biaya (RAB) Transparan</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Nusantara Karya Konstruksi <a href="https://instagram.com/jnjunaedi">By Jujun Junaedi</a>
          </div>
        </div>
      </footer>
    </>
  );
};
