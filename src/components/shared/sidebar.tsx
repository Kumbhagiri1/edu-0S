"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, BookOpen, Settings, LogOut } from "lucide-react";

export function Sidebar({ role }: { role: 'admin' | 'tenant' | 'teacher' | 'student' }) {
  const pathname = usePathname();

  // Define menu items for each level
  const menus = {
    admin: [
      { name: 'Platform', href: '/admin', icon: LayoutDashboard },
      { name: 'All Tenants', href: '/admin/tenants', icon: Users },
    ],
    tenant: [
      { name: 'School Overview', href: '/dashboard', icon: LayoutDashboard },
      { name: 'My Teachers', href: '/dashboard/teachers', icon: Users },
    ],
    teacher: [
      { name: 'My Classes', href: '/classes', icon: BookOpen },
    ],
    student: [
      { name: 'My Learning', href: '/portal', icon: BookOpen },
    ]
  };

  const currentMenu = menus[role] || [];

  return (
    <aside className="w-64 bg-white border-r flex flex-col h-full">
      <div className="p-6 font-bold text-indigo-600">Edu-OS</div>
      <nav className="flex-1 px-4 space-y-1">
        {currentMenu.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              pathname === item.href ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <item.icon size={19} />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}