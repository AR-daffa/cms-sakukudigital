"use client";

import React, { useState } from "react";
import { 
  FiPieChart, FiTrendingUp, FiDollarSign, 
  FiCreditCard, FiFilter, FiDownload, FiActivity
} from "react-icons/fi";

export default function AnalyticsPage() {
  // State untuk filter bulan (bikin tombol filternya interaktif)
  const [selectedMonth, setSelectedMonth] = useState("April 2026");

  return (
    <div className="p-8 animate-in fade-in zoom-in-95 duration-300">
      
      {/* HEADER HALAMAN */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1E293B]">Analisis Data Transaksi</h1>
          <p className="text-slate-500 mt-1">Wawasan mendalam terkait volume transaksi, perilaku pengguna, dan AI.</p>
        </div>
        
        {/* Tombol Aksi */}
        <div className="flex items-center gap-3">
          <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-white border border-gray-200 text-[#1E293B] text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 font-medium shadow-sm cursor-pointer"
          >
            <option>April 2026</option>
            <option>Maret 2026</option>
            <option>Februari 2026</option>
          </select>
          <button className="flex items-center gap-2 bg-[#1E293B] hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-sm active:scale-95">
            <FiDownload /> Ekspor
          </button>
        </div>
      </div>

      {/* KPI CARDS (Statistik Utama) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-blue-50 opacity-50 group-hover:scale-110 transition-transform"><FiDollarSign className="text-9xl" /></div>
          <p className="text-sm font-medium text-slate-500 mb-1 relative z-10">Total Volume Transaksi</p>
          <h3 className="text-2xl font-bold text-[#1E293B] relative z-10">Rp 4.2 Miliar</h3>
          <span className="inline-block mt-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md relative z-10">+15% dari bulan lalu</span>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-orange-50 opacity-50 group-hover:scale-110 transition-transform"><FiCreditCard className="text-9xl" /></div>
          <p className="text-sm font-medium text-slate-500 mb-1 relative z-10">Rata-rata Per User</p>
          <h3 className="text-2xl font-bold text-[#1E293B] relative z-10">Rp 2.8 Juta</h3>
          <span className="inline-block mt-2 text-xs font-semibold text-slate-500 bg-slate-50 px-2 py-1 rounded-md relative z-10">Stabil</span>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-red-50 opacity-50 group-hover:scale-110 transition-transform"><FiActivity className="text-9xl" /></div>
          <p className="text-sm font-medium text-slate-500 mb-1 relative z-10">Impulsive Buying (Dicegah)</p>
          <h3 className="text-2xl font-bold text-red-600 relative z-10">3.450 <span className="text-sm font-normal text-slate-500">kali</span></h3>
          <span className="inline-block mt-2 text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-md relative z-10">Diselamatkan oleh AI</span>
        </div>

        <div className="bg-gradient-to-br from-[#4A5D75] to-[#1E293B] p-6 rounded-2xl shadow-sm text-white">
          <p className="text-sm font-medium text-slate-300 mb-1">Success Rate OCR</p>
          <h3 className="text-3xl font-bold mb-2">96.8%</h3>
          <div className="w-full bg-white/20 rounded-full h-1.5 mt-4">
            <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: '96.8%' }}></div>
          </div>
          <p className="text-xs text-slate-300 mt-2">12.400 struk berhasil dibaca</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* CHART 1: Kategori Pengeluaran Terbesar (Progress Bars) */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 lg:col-span-1">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#1E293B] text-lg">Distribusi Kategori</h3>
            <div className="p-2 bg-blue-50 rounded-xl text-blue-600"><FiPieChart /></div>
          </div>

          <div className="space-y-6">
            {/* Item Kategori */}
            {[
              { name: "Makanan & Minuman", percent: 45, color: "bg-orange-500", val: "Rp 1.89M" },
              { name: "Transportasi", percent: 25, color: "bg-blue-500", val: "Rp 1.05M" },
              { name: "Belanja (Lifestyle)", percent: 15, color: "bg-purple-500", val: "Rp 630Jt" },
              { name: "Tagihan & Utilitas", percent: 10, color: "bg-emerald-500", val: "Rp 420Jt" },
              { name: "Lainnya", percent: 5, color: "bg-slate-400", val: "Rp 210Jt" },
            ].map((cat, i) => (
              <div key={i} className="group">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-slate-700">{cat.name}</span>
                  <span className="font-bold text-[#1E293B]">{cat.val}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <div className={`${cat.color} h-full rounded-full transition-all duration-1000 group-hover:opacity-80`} style={{ width: `${cat.percent}%` }}></div>
                </div>
                <p className="text-xs text-slate-400 mt-1">{cat.percent}% dari total transaksi</p>
              </div>
            ))}
          </div>
        </div>

        {/* CHART 2: Tren Transaksi Harian (Bar Chart Mockup) */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="font-bold text-[#1E293B] text-lg">Tren Volume Transaksi</h3>
              <p className="text-sm text-slate-500">Pergerakan transaksi harian di periode {selectedMonth}</p>
            </div>
            <button className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg">
              <FiTrendingUp /> Detail
            </button>
          </div>

          {/* Area Bar Chart */}
          <div className="flex-1 flex items-end justify-between gap-1 sm:gap-2 mt-4 pt-4 border-b border-gray-100 pb-2">
            {[
              { day: '01', height: '40%' }, { day: '05', height: '55%' }, { day: '10', height: '80%' }, 
              { day: '15', height: '60%' }, { day: '20', height: '90%' }, { day: '25', height: '100%' }, 
              { day: '30', height: '75%' }
            ].map((data, index) => (
              <div key={index} className="w-full h-48 sm:h-56 flex flex-col justify-end items-center group">
                <div 
                  className="w-full max-w-[2rem] md:max-w-[3rem] bg-blue-100 group-hover:bg-blue-600 rounded-t-lg transition-all duration-300 relative cursor-pointer"
                  style={{ height: data.height }}
                >
                  {/* Tooltip Hover */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1E293B] text-white text-xs px-2 py-1 rounded font-bold whitespace-nowrap transition-opacity z-10">
                    High
                  </div>
                </div>
                <span className="text-xs text-slate-500 mt-3 font-medium">Tgl {data.day}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-4 flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              <span className="text-slate-600">Puncak Transaksi: <span className="font-bold text-[#1E293B]">Tgl 25 (Gajian)</span></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}