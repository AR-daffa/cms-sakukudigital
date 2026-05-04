"use client";

import React, { useState } from "react";
import { FiCpu, FiUsers, FiBarChart2, FiCheckCircle, FiXCircle, FiArrowLeft, FiTrendingUp, FiTrendingDown } from "react-icons/fi";
import { IoRestaurantOutline, IoCarOutline, IoLaptopOutline } from "react-icons/io5";

export default function DashboardPage() {
  const [showChart, setShowChart] = useState(false);

  const chartData = [
    { month: 'Nov', regVal: 450, actVal: 300, regHeight: '35%', actHeight: '25%' },
    { month: 'Des', regVal: 680, actVal: 500, regHeight: '55%', actHeight: '40%' },
    { month: 'Jan', regVal: 520, actVal: 400, regHeight: '45%', actHeight: '30%' },
    { month: 'Feb', regVal: 910, actVal: 750, regHeight: '75%', actHeight: '60%' },
    { month: 'Mar', regVal: 1100, actVal: 890, regHeight: '90%', actHeight: '70%' },
    { month: 'Apr', regVal: 1245, actVal: 1120, regHeight: '100%', actHeight: '90%', active: true },
  ];

  return (
    <div className="p-8">
      {/* Header Halaman */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1E293B]">Dashboard</h1>
          <p className="text-slate-500 mt-1">Pantau performa AI dan analitik pengguna hari ini.</p>
        </div>
        <div className="text-sm text-slate-500 bg-white px-5 py-2.5 rounded-full border border-gray-200 shadow-sm font-medium">
          Senin, 4 Mei 2026
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* KARTU INTERAKTIF */}
        <div className="lg:col-span-2 min-h-[320px] relative">
          
          {!showChart && (
            <div className="absolute inset-0 bg-gradient-to-br from-[#4A5D75] to-[#1E293B] rounded-[2rem] p-8 text-white shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 right-32 w-32 h-32 bg-white/5 rounded-full -mb-16"></div>

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                  <div className="border-b md:border-b-0 md:border-r border-white/20 pb-4 md:pb-0 pr-4">
                    <p className="text-sm text-slate-200 font-medium mb-1">Total Pengguna Terdaftar</p>
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">15.842 <span className="text-xl font-normal opacity-70">User</span></h2>
                    <div className="flex items-center gap-2 mt-3 text-sm">
                      <span className="flex items-center gap-1 text-emerald-400 font-semibold bg-emerald-400/10 px-2 py-0.5 rounded"><FiTrendingUp /> +12.5%</span>
                      <span className="text-slate-300">vs bln lalu</span>
                    </div>
                  </div>
                  <div className="pl-0 md:pl-2">
                    <p className="text-sm text-slate-200 font-medium mb-1">Total Pengguna Aktif</p>
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">12.450 <span className="text-xl font-normal opacity-70">User</span></h2>
                    <div className="flex items-center gap-2 mt-3 text-sm">
                      <span className="flex items-center gap-1 text-red-400 font-semibold bg-red-400/10 px-2 py-0.5 rounded"><FiTrendingDown /> -2.1%</span>
                      <span className="text-slate-300">vs bln lalu</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8 md:mt-10">
                  <button onClick={() => setShowChart(true)} className="flex items-center gap-2 bg-white text-[#1E293B] px-6 py-3.5 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-sm active:scale-95">
                    <FiBarChart2 className="text-lg" /> Lihat Grafik
                  </button>
                </div>
              </div>
            </div>
          )}

          {showChart && (
            <div className="absolute inset-0 bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100 flex flex-col animate-in fade-in zoom-in-95 duration-300">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-[#1E293B] text-lg">Perbandingan Terdaftar vs Aktif</h3>
                  <div className="flex gap-4 mt-2">
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-[#1E293B] rounded-sm"></div><span className="text-xs text-slate-500 font-medium">Terdaftar</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-blue-500 rounded-sm"></div><span className="text-xs text-slate-500 font-medium">Aktif</span></div>
                  </div>
                </div>
                <button onClick={() => setShowChart(false)} className="flex items-center gap-2 text-sm bg-gray-50 border border-gray-200 hover:bg-gray-100 text-slate-600 px-4 py-2 rounded-xl transition-colors font-medium active:scale-95">
                  <FiArrowLeft /> Kembali
                </button>
              </div>

              <div className="flex-1 flex items-end justify-between gap-3 md:gap-6 pt-2 pb-2 border-b border-gray-100">
                {chartData.map((data) => (
                  <div key={data.month} className="w-full h-full flex flex-col justify-end items-center group">
                    <div className="flex items-end w-full h-full gap-1 cursor-pointer">
                      <div className={`w-1/2 rounded-t transition-all duration-500 relative ${data.active ? 'bg-[#1E293B]' : 'bg-slate-300 group-hover:bg-[#1E293B]'}`} style={{ height: data.regHeight }}>
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1E293B] text-white text-[10px] px-1.5 py-0.5 rounded font-medium z-10 whitespace-nowrap">{data.regVal}</div>
                      </div>
                      <div className={`w-1/2 rounded-t transition-all duration-500 relative ${data.active ? 'bg-blue-500' : 'bg-blue-300 group-hover:bg-blue-500'}`} style={{ height: data.actHeight }}>
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded font-medium z-10 whitespace-nowrap">{data.actVal}</div>
                      </div>
                    </div>
                    <span className={`text-xs mt-3 ${data.active ? 'font-bold text-[#1E293B]' : 'text-slate-500'}`}>{data.month}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Decision Stats Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col justify-center min-h-[320px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#1E293B] text-lg">Performa AI Go/No-Go</h3>
            <div className="p-2.5 bg-blue-50 rounded-xl"><FiCpu className="text-blue-600 text-xl" /></div>
          </div>
          <div className="space-y-6">
            <div className="group cursor-pointer">
              <div className="flex justify-between text-sm mb-2 font-medium"><span className="text-slate-600">Disetujui (Go)</span><span className="text-[#1E293B] font-bold">72%</span></div>
              <div className="w-full bg-gray-100 rounded-full h-3"><div className="bg-[#1E293B] h-full rounded-full" style={{ width: '72%' }}></div></div>
            </div>
            <div className="group cursor-pointer">
              <div className="flex justify-between text-sm mb-2 font-medium"><span className="text-slate-600">Dicegah (No-Go)</span><span className="text-[#1E293B] font-bold">28%</span></div>
              <div className="w-full bg-gray-100 rounded-full h-3"><div className="bg-red-400 h-full rounded-full" style={{ width: '28%' }}></div></div>
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-8 pt-6 border-t border-gray-100 leading-relaxed">AI berhasil mencegah <span className="font-bold text-[#1E293B] bg-green-50 px-2 py-1 rounded-md border border-green-100">Rp 12.5M</span> potensi boncos.</p>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-bold text-[#1E293B] text-xl">Monitoring Transaksi (Privacy Mode)</h3>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 active:scale-95 transition-transform bg-blue-50 px-4 py-2 rounded-xl">
            Lihat Semua Rekap &gt;
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-sm border-b border-gray-100 uppercase tracking-wider">
                <th className="pb-4 font-semibold px-4">Kategori & Item</th>
                <th className="pb-4 font-semibold px-4">User ID</th>
                <th className="pb-4 font-semibold px-4">Validasi AI</th>
                <th className="pb-4 font-semibold px-4 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b border-gray-50 hover:bg-slate-50 transition-colors cursor-pointer">
                <td className="py-5 px-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#1E293B] rounded-2xl flex items-center justify-center text-white text-xl shadow-sm"><IoRestaurantOutline /></div>
                    <div>
                      <p className="font-bold text-[#1E293B] text-base">W***eg M***ri</p>
                      <p className="text-sm text-slate-500 mt-0.5">Makanan & Minuman</p>
                    </div>
                  </div>
                </td>
                <td className="py-5 px-4 font-medium text-slate-500">USR-***2A</td>
                <td className="py-5 px-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold border border-green-200">
                    <FiCheckCircle className="text-sm" /> GO
                  </span>
                </td>
                <td className="py-5 px-4 text-right font-bold text-[#1E293B] text-base">Rp 25.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}