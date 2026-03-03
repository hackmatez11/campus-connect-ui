import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import StatsCard from "@/components/cards/StatsCard";
import VerificationBadge from "@/components/ui/VerificationBadge";
import { mockDashboardStats, mockStudents } from "@/mock/data";
import { Users, ShieldCheck, Clock, Send, Search, ChevronLeft, ChevronRight, CheckCircle, XCircle } from "lucide-react";
import { motion } from "framer-motion";

const stats = mockDashboardStats.admin;

export default function AdminDashboard() {
  const [tab, setTab] = useState<"students" | "verification">("students");
  const [search, setSearch] = useState("");

  const filtered = mockStudents.filter((s) => !search || s.name.toLowerCase().includes(search.toLowerCase()));
  const pending = mockStudents.filter((s) => s.verificationStatus === "pending");

  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage users, verifications, and platform data</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Users" value={stats.totalUsers} icon={Users} color="primary" />
          <StatsCard title="Verified Students" value={stats.verifiedStudents} icon={ShieldCheck} color="success" />
          <StatsCard title="Pending Reviews" value={stats.pendingReviews} icon={Clock} color="warning" />
          <StatsCard title="Total Referrals" value={stats.totalReferrals} icon={Send} color="gold" />
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-1 bg-muted rounded-xl p-1 w-fit">
          {(["students", "verification"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                tab === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "students" ? "Student Management" : "Verification Review"}
            </button>
          ))}
        </div>

        {tab === "students" && (
          <div className="space-y-4">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Department</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Year</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Referrals</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((s) => (
                      <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="py-3 px-4 font-medium text-foreground">{s.name}</td>
                        <td className="py-3 px-4 text-muted-foreground">{s.department}</td>
                        <td className="py-3 px-4 text-muted-foreground">{s.year}</td>
                        <td className="py-3 px-4"><VerificationBadge status={s.verificationStatus} showLabel /></td>
                        <td className="py-3 px-4 text-muted-foreground">{s.referralsReceived}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-border">
                <p className="text-xs text-muted-foreground">Showing {filtered.length} of {mockStudents.length}</p>
                <div className="flex gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground"><ChevronLeft className="w-4 h-4" /></button>
                  <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium">1</button>
                  <button className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "verification" && (
          <div className="space-y-4">
            {pending.length === 0 ? (
              <div className="text-center py-16 bg-card border border-border rounded-xl">
                <ShieldCheck className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-muted-foreground">No pending reviews</p>
              </div>
            ) : (
              pending.map((s) => (
                <div key={s.id} className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold shrink-0">
                    {s.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{s.name}</p>
                    <p className="text-sm text-muted-foreground">{s.department} · Score: {s.verificationScore ?? "N/A"}</p>
                  </div>
                  <div className="flex gap-2">
                    <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-success text-success-foreground text-sm font-medium">
                      <CheckCircle className="w-4 h-4" /> Approve
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-destructive text-destructive-foreground text-sm font-medium">
                      <XCircle className="w-4 h-4" /> Reject
                    </motion.button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
