"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiPieChart, FiCamera, FiCpu, FiUsers, FiSettings } from "react-icons/fi";

export default function Sidebar() {
  const pathname = usePathname(); // Untuk mendeteksi kita lagi di URL mana

  const mainMenus = [
    { name: "Dashboard", href: "/dashboard", icon: <FiHome className="text-lg" /> },
    { name: "Analisis Data", href: "/analisis", icon: <FiPieChart className="text-lg" /> },
    { name: "AI Monitoring", href: "/ai-monitoring", icon: <FiCpu className="text-lg" /> },
    { name: "OCR Scans", href: "/ocr", icon: <FiCamera className="text-lg" /> },
  ];

  const systemMenus = [
    { name: "Manajemen User", href: "/user_management", icon: <FiUsers className="text-lg" /> },
    { name: "Pengaturan", href: "/settings", icon: <FiSettings className="text-lg" /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col flex-shrink-0 z-20">
      <div className="h-20 flex items-center px-8 border-b border-gray-100">
        <span className="text-[#1E293B] text-2xl font-bold tracking-tight">
          SakuKu<span className="text-blue-600">Digital</span>
        </span>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu Utama</p>
        {mainMenus.map((menu) => {
          const isActive = pathname.startsWith(menu.href);
          return (
            <Link key={menu.name} href={menu.href}>
              <div className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all active:scale-95 ${
                  isActive ? "bg-[#1E293B] text-white shadow-md" : "text-slate-500 hover:bg-gray-50 hover:text-[#1E293B]"
              }`}>
                {menu.icon}
                <span className="font-medium">{menu.name}</span>
              </div>
            </Link>
          );
        })}

        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-6 mb-2">Sistem</p>
        {systemMenus.map((menu) => {
          const isActive = pathname.startsWith(menu.href);
          return (
            <Link key={menu.name} href={menu.href}>
              <div className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all active:scale-95 ${
                  isActive ? "bg-[#1E293B] text-white shadow-md" : "text-slate-500 hover:bg-gray-50 hover:text-[#1E293B]"
              }`}>
                {menu.icon}
                <span className="font-medium">{menu.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}