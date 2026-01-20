import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, School } from "lucide-react";

export default function Home() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-slate-50 text-slate-900">
      <div className="text-center space-y-6 max-w-lg p-8">
        
        {/* Logo Icon */}
        <div className="mx-auto w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
          <School className="text-white h-8 w-8" />
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Edu-OS
        </h1>
        
        <p className="text-lg text-slate-600">
          The operating system for modern education. Manage students, classes, and careers in one unified platform.
        </p>

        <div className="pt-4">
          <Link href="/login">
            <Button size="lg" className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8">
              Enter Platform <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>

      <footer className="absolute bottom-4 text-sm text-slate-400">
        © 2026 Talent Data Supply
      </footer>
    </div>
  );
}