"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, BookOpen, Settings, LogOut } from "lucide-react";
import { signOutAction } from "@/actions/auth-actions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  // This ensures the UI only renders on the client, fixing the hydration error
  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Students', href: '/admin/students', icon: Users },
    { name: 'Courses', href: '/admin/courses', icon: BookOpen },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  if (!mounted) {
    return <div className="min-h-screen bg-slate-50" />; // Empty shell while loading
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col fixed h-full">
        <div className="p-6">
          <h2 className="text-xl font-bold text-indigo-600 tracking-tight">Edu-OS</h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-all group"
            >
              <item.icon size={19} className="group-hover:scale-110 transition-transform" />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t">
           <form action={signOutAction}>
             <button 
               type="submit"
               className="flex w-full items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
             >
               <LogOut size={19} />
               <span>Logout</span>
             </button>
           </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}