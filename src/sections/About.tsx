import React from 'react';
import { Compass, Building2, Hammer, CheckCircle2 } from 'lucide-react';

const stats = [
  { value: '85+', label: 'Proyek Selesai' },
  { value: '8 Tahun', label: 'Pengalaman Lapangan' },
  { value: '100%', label: 'Transparansi RAB' },
  { value: '10 Tahun', label: 'Garansi Struktur' },
];

const services = [
  {
    title: 'Desain Arsitektur & 3D',
    description: 'Perencanaan denah tata ruang, gambar kerja teknis (DED), hingga visualisasi render 3D realistis sebelum proses pembangunan dimulai.',
    features: ['Gambar Denah & Tampak', 'Visualisasi 3D Eksterior & Interior', 'Perhitungan Rencana Anggaran Biaya'],
    icon: Compass,
  },
  {
    title: 'Pembangunan Baru (Bangun Nol)',
    description: 'Jasa kontraktor bangun rumah tinggal, ruko, kantor, maupun gudang dari lahan kosong hingga serah terima kunci dengan pengawasan ketat.',
    features: ['Material Standar SNI', 'Laporan Progres Mingguan', 'Garansi Struktur Bangunan'],
    icon: Building2,
  },
  {
    title: 'Renovasi & Interior Custom',
    description: 'Peremajaan fasad bangunan lama, penambahan lantai, perbaikan atap, serta pembuatan kitchen set dan furnitur custom presisi.',
    features: ['Tanpa Bongkar Total (Efisien)', 'Pengerjaan Rapi & Tepat Waktu', 'Garansi Pemeliharaan 6 Bulan'],
    icon: Hammer,
  },
];

export const About: React.FC = () => {
  return (
    <>
      <section id="tentang" className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-widest text-amber-600 uppercase">Tentang Nusantara Karya</span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 ">Mitra Konstruksi Profesional & Terpercaya</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">Didukung oleh tim arsitek dan insinyur sipil berpengalaman, kami berkomitmen menghadirkan bangunan berkualitas tinggi dengan rincian biaya yang jujur sejak awal.</p>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-7">
              {stats.map((stat, index) => (
                <div key={index} className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center">
                  <p className="text-2xl font-extrabold text-amber-600">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="layanan" className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-amber-600 uppercase">Layanan Kami</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Solusi Lengkap Kebutuhan Bangunan Anda</h2>
            <p className="mt-4 text-base text-slate-600">Kami menangani seluruh tahapan konstruksi secara terpadu agar Anda tidak perlu repot mengurus banyak vendor terpisah.</p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl">
                  <div>
                    <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-600" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
