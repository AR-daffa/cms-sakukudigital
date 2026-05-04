"use client";

import React, { useState } from "react";
import { 
  FiCamera, FiCheckCircle, FiXCircle, FiClock, 
  FiSearch, FiFilter, FiImage, FiRefreshCw, FiMoreVertical 
} from "react-icons/fi";

export default function OcrMonitoringPage() {
  const [activeTab, setActiveTab] = useState("Semua");

  // Data Mockup untuk OCR Scans (Tabel ocr_scans)
  const ocrLogs = [
    { id: "OCR-991", user: "nabila_putri", merchant: "Indomaret Point", amount: 45500, status: "Success", date: "4 Mei 2026, 13:45" },
    { id: "OCR-992", user: "budi_santoso", merchant: "SPBU Pertamina", amount: 150000, status: "Success", date: "4 Mei 2026, 12:30" },
    { id: "OCR-993", user: "cindy.aw", merchant: "Tidak Terbaca (Blur)", amount: null, status: "Failed", date: "4 Mei 2026, 11:15" },
    { id: "OCR-994", user: "doni_freelance", merchant: "Kopi Kenangan", amount: 24000, status: "Processing", date: "4 Mei 2026, 10:05" },
    { id: "OCR-995", user: "eka_mahasiswa", merchant: "Warteg Bahari", amount: null, status: "Failed", date: "4 Mei 2026, 09:20" },
  ];

  const handleActionClick = (actionName: string) => {
    alert(`Membuka aksi: ${actionName}`);
  };

  return (
    <div className="p-8 animate-in fade-in zoom-in-95 duration-300">
      
      {/* HEADER HALAMAN */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1E293B] flex items-center gap-3">
            <FiCamera className="text-blue-600" /> OCR Monitoring
          </h1>
          <p className="text-slate-500 mt-1">Pantau antrean pemindaian struk, tingkat keberhasilan, dan perbaikan manual.</p>
        </div>
        <div className="text-sm text-slate-500 bg-white px-5 py-2.5 rounded-full border border-gray-200 shadow-sm font-medium">
          Akurasi Scanner: <span className="text-emerald-600 font-bold ml-1">94.5%</span>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl"><FiCamera /></div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Total Scan (Hari Ini)</p>
            <h3 className="text-xl font-bold text-[#1E293B]">1,284</h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-xl"><FiCheckCircle /></div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Berhasil (Success)</p>
            <h3 className="text-xl font-bold text-[#1E293B]">1.213</h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-xl"><FiXCircle /></div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Gagal (Failed)</p>
            <h3 className="text-xl font-bold text-[#1E293B]">45</h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-xl"><FiClock /></div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Dalam Antrean (Queue)</p>
            <h3 className="text-xl font-bold text-[#1E293B]">26</h3>
          </div>
        </div>
      </div>

      {/* TABEL OCR LOGS */}
      <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col">
        
        {/* Header Tabel & Tabs */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
          <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
            {["Semua", "Failed (Butuh Tinjauan)", "Processing", "Success"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab 
                    ? "bg-white text-[#1E293B] shadow-sm" 
                    : "text-slate-500 hover:text-[#1E293B]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="flex gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Cari merchant, user..." className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <button className="p-2 bg-gray-50 text-slate-600 border border-gray-200 hover:bg-gray-100 rounded-xl transition-colors"><FiFilter /></button>
          </div>
        </div>

        {/* Tabel */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="pb-4 px-4 font-semibold">Foto Struk</th>
                <th className="pb-4 px-4 font-semibold">User & Merchant</th>
                <th className="pb-4 px-4 font-semibold">Status Scan</th>
                <th className="pb-4 px-4 font-semibold">Nominal Terbaca</th>
                <th className="pb-4 px-4 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 text-sm">
              {ocrLogs.map((log) => (
                <tr key={log.id} className="border-b border-gray-50 hover:bg-slate-50 transition-colors group">
                  
                  {/* Kolom Foto Thumbnail */}
                  <td className="py-4 px-4">
                    <div 
                      onClick={() => handleActionClick(`Lihat Foto ${log.id}`)}
                      className="w-16 h-20 bg-gray-200 rounded-lg border border-gray-300 flex items-center justify-center cursor-pointer group-hover:border-blue-400 transition-colors overflow-hidden relative"
                    >
                      <FiImage className="text-2xl text-gray-400" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-xs font-medium">Lihat</span>
                      </div>
                    </div>
                  </td>

                  {/* Kolom Info */}
                  <td className="py-4 px-4">
                    <p className="font-bold text-[#1E293B] text-base">{log.merchant}</p>
                    <p className="text-xs text-slate-500 mt-1">@{log.user}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{log.date}</p>
                  </td>

                  {/* Kolom Status */}
                  <td className="py-4 px-4">
                    {log.status === "Success" && (
                      <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-green-200">
                        <FiCheckCircle /> Success
                      </span>
                    )}
                    {log.status === "Failed" && (
                      <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-200">
                        <FiXCircle /> Failed
                      </span>
                    )}
                    {log.status === "Processing" && (
                      <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-orange-200">
                        <FiClock className="animate-spin" /> Processing
                      </span>
                    )}
                  </td>

                  {/* Kolom Nominal */}
                  <td className="py-4 px-4 font-semibold text-[#1E293B]">
                    {log.amount ? `Rp ${log.amount.toLocaleString('id-ID')}` : (
                      <span className="text-slate-400 italic font-normal">- Tidak terbaca -</span>
                    )}
                  </td>

                  {/* Kolom Aksi */}
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {log.status === "Failed" && (
                        <button 
                          onClick={() => handleActionClick(`Perbaikan Manual ${log.id}`)}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
                        >
                          Review Manual
                        </button>
                      )}
                      {log.status !== "Failed" && (
                        <button 
                          onClick={() => handleActionClick(`Retry Scan ${log.id}`)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                          title="Scan Ulang"
                        >
                          <FiRefreshCw />
                        </button>
                      )}
                      <button 
                        onClick={() => handleActionClick(`Opsi Lanjutan ${log.id}`)}
                        className="p-2 text-slate-400 hover:text-[#1E293B] hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <FiMoreVertical />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}