import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export const metadata: Metadata = {
  title: "SakuKuDigital CMS",
  description: "Dashboard Panel SakuKuDigital",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      {/* Tambahkan bg-[#F8F9FA] secara eksplisit di sini */}
      <body className="flex h-screen bg-[#F8F9FA] font-sans text-slate-800 overflow-hidden">
        
        <Sidebar />
        
        {/* Tambahkan juga di wrapper utama ini */}
        <div className="flex-1 flex flex-col overflow-hidden relative bg-[#F8F9FA]">
          <Topbar />
          
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
        
      </body>
    </html>
  );
}