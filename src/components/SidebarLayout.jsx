"use client";
import { Sidebar } from "@/components/ui/sidebar";
import { Home, CalendarCheck, HandCoins, Megaphone } from "lucide-react";

const links = [
  { label: "Home", href: "/admin/dashboard", icon: <Home size={20} /> },
  { label: "Attendance", href: "/admin/attendance", icon: <CalendarCheck size={20} /> },
  { label: "Fees", href: "/admin/fees", icon: <HandCoins size={20} /> },
  { label: "Notice", href: "/admin/notice", icon: <Megaphone size={20} /> },
];

export default function SidebarLayout({ children }) {
  return (
    <div className="flex h-screen w-full">
      <Sidebar links={links} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}