"use client";

import React, { useState } from "react";
import { 
  FiCpu, FiCheckCircle, FiXCircle, FiActivity, 
  FiSearch, FiFilter, FiPlay, FiMessageSquare 
} from "react-icons/fi";

export default function AiMonitoringPage() {
  const [sandboxItem, setSandboxItem] = useState("");
  const [sandboxAmount, setSandboxAmount] = useState("");
  const [sandboxResult, setSandboxResult] = useState<string | null>(null);

  // Fungsi simulasi test Sandbox
  const handleTestSandbox = () => {
    if (!sandboxItem || !sandboxAmount) return alert("Isi nama item dan nominal dulu!");
    
    // Simulasi loading singkat lalu munculin hasil
    setSandboxResult("loading");
    setTimeout(() => {
      const amount = parseInt(sandboxAmount);
      if (amount > 100000) {
        setSandboxResult("NO-GO");
      } else {
        setSandboxResult("GO");
      }
    }, 800);
  };

  // Data Mockup untuk Log Keputusan AI
  const aiLogs = [
    { id: "LOG-8821", user: "nabila_putri", item: "Kopi Susu Kekinian", category: "Makanan", amount: 45000, decision: "No-Go", reason: "Budget harian tersisa Rp 15.000. Pembelian ini akan menyebabkan boncos.", time: "10:42 WIB" },
    { id: "LOG-8822", user: "budi_santoso", item: "Isi Bensin Pertamax", category: "Transportasi", amount: 35000, decision: "Go", reason: "Kebutuhan esensial. Budget transportasi bulanan masih aman (60%).", time: "10:15 WIB" },
    { id: "LOG-8823", user: "cindy.aw", item: "Tiket Konser VIP", category: "Hiburan", amount: 1250000, decision: "No-Go", reason: "Melebihi total limit budget Hiburan bulan ini sebesar Rp 500.000.", time: "09:30 WIB" },
    { id: "LOG-8824", user: "doni_freelance", item: "Langganan Netflix", category: "Hiburan", amount: 65000, decision: "Go", reason: "Sesuai dengan pola pengeluaran rutin bulanan. Budget tersedia.", time: "08:45 WIB" },
  ];

  return (
    <div className="p-8 animate-in fade-in zoom-in-95 duration-300">
      
      {/* HEADER HALAMAN */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1E293B] flex items-center gap-3">
            <FiCpu className="text-blue-600" /> AI Monitoring
          </h1>
          <p className="text-slate-500 mt-1">Pantau log keputusan Go/No-Go dan uji coba model AI SakuKu.</p>
        </div>
        <div className="text-sm text-slate-500 bg-white px-5 py-2.5 rounded-full border border-gray-200 shadow-sm font-medium">
          Status Engine: <span className="text-green-600 font-bold ml-1">● Online (Stable)</span>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl"><FiActivity /></div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Total Request AI (Hari Ini)</p>
            <h3 className="text-xl font-bold text-[#1E293B]">1,842</h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-xl"><FiCheckCircle /></div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Disetujui (Go)</p>
            <h3 className="text-xl font-bold text-[#1E293B]">1.326</h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-xl"><FiXCircle /></div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-0.5">Dicegah (No-Go)</p>
            <h3 className="text-xl font-bold text-[#1E293B]">516</h3>
          </div>
        </div>
        <div className="bg-[#1E293B] p-5 rounded-2xl shadow-sm border border-[#1E293B] flex items-center gap-4 text-white">
          <div className="w-12 h-12 rounded-xl bg-white/10 text-emerald-400 flex items-center justify-center text-xl"><FiCheckCircle /></div>
          <div>
            <p className="text-xs font-medium text-slate-300 mb-0.5">Akurasi Validasi</p>
            <h3 className="text-xl font-bold">98.4%</h3>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT GRID (Tabel Logs vs Sandbox) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* KOLOM KIRI: Tabel Decision Logs */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#1E293B] text-lg">Live Decision Logs</h3>
            <div className="flex gap-2">
              <button className="p-2 bg-gray-50 text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"><FiSearch /></button>
              <button className="p-2 bg-gray-50 text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"><FiFilter /></button>
            </div>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-gray-100">
                  <th className="pb-3 px-2 font-semibold">User & Item</th>
                  <th className="pb-3 px-2 font-semibold">Nominal</th>
                  <th className="pb-3 px-2 font-semibold text-center">Keputusan</th>
                  <th className="pb-3 px-2 font-semibold">Alasan AI (Reason)</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 text-sm">
                {aiLogs.map((log) => (
                  <tr key={log.id} className="border-b border-gray-50 hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-2">
                      <p className="font-bold text-[#1E293B]">{log.item}</p>
                      <p className="text-xs text-slate-500 mt-0.5">@{log.user} • {log.time}</p>
                    </td>
                    <td className="py-4 px-2 font-semibold text-[#1E293B]">
                      Rp {log.amount.toLocaleString('id-ID')}
                    </td>
                    <td className="py-4 px-2 text-center">
                      {log.decision === "Go" ? (
                        <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2.5 py-1 rounded-md text-xs font-bold border border-green-100">
                          GO
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 px-2.5 py-1 rounded-md text-xs font-bold border border-red-100">
                          NO-GO
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex items-start gap-2">
                        <FiMessageSquare className="text-slate-400 mt-0.5 shrink-0" />
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {log.reason}
                        </p>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <button className="mt-4 w-full py-2.5 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors">
            Muat Log Sebelumnya
          </button>
        </div>

        {/* KOLOM KANAN: AI Sandbox */}
        <div className="bg-slate-50 rounded-[2rem] p-6 md:p-8 border border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-blue-600 text-white rounded-lg"><FiPlay /></div>
            <h3 className="font-bold text-[#1E293B] text-lg">AI Sandbox</h3>
          </div>
          <p className="text-sm text-slate-500 mb-6">Uji coba logika pengambilan keputusan AI SakuKu tanpa mempengaruhi database asli.</p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Nama Item / Barang</label>
              <input 
                type="text" 
                value={sandboxItem}
                onChange={(e) => setSandboxItem(e.target.value)}
                placeholder="Contoh: Tiket Bioskop" 
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-slate-800 placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Nominal (Rp)</label>
              <input 
                type="number" 
                value={sandboxAmount}
                onChange={(e) => setSandboxAmount(e.target.value)}
                placeholder="Contoh: 50000" 
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-slate-800 placeholder:text-slate-400"
              />
            </div>
            <div className="pt-2">
              <button 
                type="button" 
                onClick={handleTestSandbox}
                className="w-full py-3 bg-[#1E293B] hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <FiCpu /> Jalankan Analisis AI
              </button>
            </div>
          </div>

          {/* Hasil Sandbox */}
          {sandboxResult && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider">Hasil Uji Coba</p>
              
              {sandboxResult === "loading" ? (
                <div className="flex items-center justify-center gap-2 text-slate-500 py-4">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm font-medium">AI sedang menganalisis...</span>
                </div>
              ) : (
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-3 mb-2">
                    {sandboxResult === "GO" ? (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold border border-green-200 flex items-center gap-1"><FiCheckCircle /> GO APPROVED</span>
                    ) : (
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-sm font-bold border border-red-200 flex items-center gap-1"><FiXCircle /> NO-GO (DICEGAH)</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    <span className="font-semibold text-slate-800">Alasan:</span> {
                      sandboxResult === "GO" 
                      ? "Nominal terindikasi sebagai pengeluaran yang masih masuk akal (dibawah batas simulasi 100rb). Budget disimulasikan aman." 
                      : "Sistem mendeteksi ini sebagai pengeluaran besar (diatas batas simulasi 100rb) yang berpotensi menyebabkan boncos jika tidak ada di rencana budget."
                    }
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}