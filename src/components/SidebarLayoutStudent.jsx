"use client";
import { Sidebar } from "@/components/ui/sidebar";
import { Home, CalendarCheck, HandCoins, Megaphone, UserRoundPen } from "lucide-react";

const links = [
  { label: "Home", href: "/dashboard", icon: <Home size={20} /> },
  {label: "Update", href:"/update", icon:<UserRoundPen size={20}/>},
];

export default function SidebarLayoutStudent({ children }) {
  return (
    <div className="flex h-screen w-full">
      <Sidebar links={links} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}