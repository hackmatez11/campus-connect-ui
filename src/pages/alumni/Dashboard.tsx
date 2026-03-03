import MainLayout from "@/components/layout/MainLayout";
import StatsCard from "@/components/cards/StatsCard";
import StudentCard from "@/components/cards/StudentCard";
import { mockDashboardStats, mockStudents } from "@/mock/data";
import { Users, ShieldCheck, Send } from "lucide-react";

const stats = mockDashboardStats.alumni;

export default function AlumniDashboard() {
  const verified = mockStudents.filter((s) => s.verificationStatus === "verified" || s.verificationStatus === "gold");

  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Alumni Dashboard</h1>
          <p className="text-muted-foreground mt-1">Discover and refer verified campus talent</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatsCard title="Total Students" value={stats.totalStudents} icon={Users} color="primary" />
          <StatsCard title="Verified Students" value={stats.verifiedStudents} icon={ShieldCheck} color="success" />
          <StatsCard title="Referrals Sent" value={stats.referralsSent} icon={Send} color="gold" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Top Verified Talent</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {verified.map((s) => (
              <StudentCard key={s.id} student={s} />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
