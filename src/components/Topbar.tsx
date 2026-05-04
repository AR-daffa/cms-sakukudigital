"use client";

import { FiSearch, FiBell } from "react-icons/fi";

export default function Topbar() {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 border-b border-gray-100 z-10 flex-shrink-0">
      <div className="relative w-72">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input 
          type="text" 
          placeholder="Pencarian global..." 
          className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all focus:shadow-sm"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-slate-400 hover:text-[#1E293B] transition-colors active:scale-90">
          <FiBell className="text-2xl" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200 cursor-pointer">
          <div className="text-right">
            <p className="text-sm font-bold text-[#1E293B]">Daffa Al Haqi</p>
            <p className="text-xs text-slate-500">Super Admin</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#1E293B] text-white flex items-center justify-center font-bold shadow-sm">
            D
          </div>
        </div>
      </div>
    </header>
  );
}