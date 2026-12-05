import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import house from '../assets/house.png';

export const Hero: React.FC = () => {
  return (
    <section className="relative flex items-center overflow-hidden bg-white pt-16 pb-24 text-slate-900 lg:min-h-[650px] lg:pt-24 lg:pb-32 ">
      <div className="pointer-events-none absolute top-1/2 right-10 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl lg:right-24 lg:h-[520px] lg:w-[520px]" />

      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={house}
          alt="Background Desain Rumah Modern"
          className="h-full w-full object-cover object-right-bottom opacity-20 sm:opacity-35 lg:ml-auto lg:w-[64%] lg:object-contain lg:object-right-bottom lg:opacity-95 lg:drop-shadow-[0_20px_35px_rgba(15,23,42,0.12)]"
        />

        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-center md:text-start">
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Wujudkan Hunian Modern yang <span className="text-amber-600">Kokoh & Estetik</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm lg:text-lg leading-relaxed text-slate-600">
            Dari perencanaan desain 3D hingga serah terima kunci. Kami membantu membangun dan merenovasi rumah impian Anda dengan anggaran transparan dan material terjamin.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#kontak" className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-amber-600/20 transition-all hover:bg-amber-700">
              <span>Konsultasi & Survey Gratis</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#proyek"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white/90 px-7 py-4 text-sm font-bold text-slate-700 backdrop-blur-xs transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900"
            >
              Lihat Portofolio Proyek
            </a>
          </div>

          <div className="mt-5 flex flex-wrap justify-center items-center md:justify-start md:items-start items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6 text-xs font-semibold text-slate-600 sm:text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-600" />
              <span>Transparansi RAB</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-600" />
              <span>Garansi Struktur 10 Tahun</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-600" />
              <span>85+ Proyek Selesai</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
