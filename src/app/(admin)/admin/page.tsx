import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, GraduationCap } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Students", value: "1,284", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Active Classes", value: "42", icon: BookOpen, color: "text-indigo-600", bg: "bg-indigo-50" },
    { title: "Career Placements", value: "156", icon: GraduationCap, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Platform Overview</h1>
        <p className="text-slate-500 mt-1">Manage your education ecosystem from here.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-sm ring-1 ring-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <p className="text-xs text-emerald-600 font-medium mt-1">
                +12% <span className="text-slate-400 font-normal">vs last month</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-64 flex flex-col items-center justify-center border-dashed border-2 bg-transparent">
          <div className="text-slate-400 text-sm">Enrollment Trends Chart</div>
        </Card>
        <Card className="h-64 flex flex-col items-center justify-center border-dashed border-2 bg-transparent">
          <div className="text-slate-400 text-sm">Recent Activity Log</div>
        </Card>
      </div>
    </div>
  );
}