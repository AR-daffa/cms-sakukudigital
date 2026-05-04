"use client";

import React from "react";
import { FiUsers, FiCheckCircle, FiLock, FiSearch, FiFilter, FiEye, FiEdit2, FiMoreVertical } from "react-icons/fi";

export default function Example() {
  const mockUsers = [
    { id: "USR-892A", username: "nabila_putri", email: "nabila.putri@student.id", isActive: true, joined: "12 Apr 2026" },
    { id: "USR-104B", username: "budi_santoso", email: "budi99@gmail.com", isActive: true, joined: "15 Apr 2026" },
    { id: "USR-331C", username: "cindy.aw", email: "cindy_aw@yahoo.com", isActive: false, joined: "20 Apr 2026" },
    { id: "USR-552D", username: "doni_freelance", email: "doni.design@outlook.com", isActive: true, joined: "25 Apr 2026" },
    { id: "USR-771E", username: "eka_mahasiswa", email: "eka.mhs@ui.ac.id", isActive: true, joined: "28 Apr 2026" },
  ];

  const handleActionClick = (actionName: string) => {
    alert(`Membuka fitur: ${actionName}`);
  };

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300">
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl"><FiUsers /></div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Pengguna</p>
            <h3 className="text-2xl font-bold text-[#1E293B]">15.842</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center text-2xl"><FiCheckCircle /></div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Pengguna Aktif</p>
            <h3 className="text-2xl font-bold text-[#1E293B]">12.450</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-2xl"><FiLock /></div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Akun Suspended</p>
            <h3 className="text-2xl font-bold text-[#1E293B]">124</h3>
          </div>
        </div>
      </div>

      {/* Tabel User */}
      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h3 className="font-bold text-[#1E293B] text-xl">Daftar Pengguna Aplikasi</h3>
            <p className="text-sm text-slate-500 mt-1">Kelola status, akses, dan data profil pengguna SakuKuDigital.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Cari nama, email..." className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <button className="flex items-center gap-2 bg-gray-50 border border-gray-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-100">
              <FiFilter /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="pb-4 font-semibold px-4">Informasi Pengguna</th>
                <th className="pb-4 font-semibold px-4">User ID</th>
                <th className="pb-4 font-semibold px-4">Tanggal Bergabung</th>
                <th className="pb-4 font-semibold px-4">Status Akun</th>
                <th className="pb-4 font-semibold px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {mockUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-50 hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                        {user.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-[#1E293B]">{user.username}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-slate-500 text-sm">{user.id}</td>
                  <td className="py-4 px-4 text-sm text-slate-600">{user.joined}</td>
                  <td className="py-4 px-4">
                    {user.isActive ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Aktif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-bold border border-red-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Tidak Aktif
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => handleActionClick(`Detail ${user.username}`)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><FiEye /></button>
                      <button onClick={() => handleActionClick(`Edit ${user.username}`)} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg"><FiEdit2 /></button>
                      <button onClick={() => handleActionClick(`Opsi Lanjutan ${user.username}`)} className="p-2 text-slate-400 hover:text-[#1E293B] hover:bg-gray-100 rounded-lg"><FiMoreVertical /></button>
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