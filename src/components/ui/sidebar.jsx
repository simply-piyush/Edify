"use client";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LogOut } from "lucide-react";
import { userAuth } from "@/context/AuthContext"; 
import Logo from "@/assets/logo-b.png";

export function Sidebar({ className, links = [] }) {
  const { signOut } = userAuth(); 
  
  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div
      className={cn(
        "min-h-dvh w-10 sm:w-[60px] bg-neutral-900 text-white flex flex-col items-center py-4 gap-6",
        className
      )}
    >
      {/* Logo */}
      <img
        src={Logo}
        alt="Logo"
        className="rounded-lg w-10 h-10 object-contain bg-yellow-300 p-1"
      />
      
      {/* Links */}
      <div className="flex flex-col gap-4 mt-4 flex-1">
        {links.map((link, index) => (
          <NavLink
            key={index}
            to={link.href}
            className={({ isActive }) =>
              cn(
                "relative group flex items-center justify-center w-10 h-10 rounded-lg transition-all",
                isActive ? "bg-yellow-300 text-black" : "hover:bg-white/10"
              )
            }
          >
            {link.icon}
            {/* Tooltip */}
            <span className="absolute left-12 whitespace-nowrap text-sm bg-white text-black px-2 py-1 rounded-md shadow-md opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 z-50">
              {link.label}
            </span>
          </NavLink>
        ))}
      </div>
      
      {/* Logout Icon */}
      <button
        onClick={handleLogout}
        className="relative group flex items-center justify-center w-10 h-10 hover:bg-white/10 rounded-lg transition-all mb-20 sm:mb-0"
      >
        <LogOut size={20} />
        {/* Tooltip */}
        <span className="absolute left-12 whitespace-nowrap text-sm bg-white text-black px-2 py-1 rounded-md shadow-md opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150">
          Logout
        </span>
      </button>
    </div>
  );
}