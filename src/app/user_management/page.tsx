"use client";

import Example from "./component/Example";

export default function User_managementPage() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1E293B]">Manajemen User</h1>
          <p className="text-slate-500 mt-1">Kelola akses, status, dan data pengguna terdaftar.</p>
        </div>
        <div className="text-sm text-slate-500 bg-white px-5 py-2.5 rounded-full border border-gray-200 shadow-sm font-medium">
          Senin, 4 Mei 2026
        </div>
      </div>

      <Example />
    </div>
  );
}