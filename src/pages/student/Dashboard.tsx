import MainLayout from "@/components/layout/MainLayout";
import StatsCard from "@/components/cards/StatsCard";
import ProjectCard from "@/components/cards/ProjectCard";
import VerificationBadge from "@/components/ui/VerificationBadge";
import { mockDashboardStats, mockStudents } from "@/mock/data";
import { Code2, FolderKanban, ShieldCheck, Users } from "lucide-react";

const student = mockStudents[0];
const stats = mockDashboardStats.student;

export default function StudentDashboard() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, {student.name.split(" ")[0]} 👋</h1>
          <p className="text-muted-foreground mt-1">Here's your campus overview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Skills Added" value={stats.skillsAdded} icon={Code2} color="primary" />
          <StatsCard title="Projects" value={stats.projects} icon={FolderKanban} color="success" />
          <StatsCard title="Verification" value={stats.verificationStatus === "verified" ? "Verified ✓" : stats.verificationStatus} icon={ShieldCheck} color="warning" />
          <StatsCard title="Referrals Received" value={stats.referralsReceived} icon={Users} color="gold" />
        </div>

        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-lg font-semibold text-foreground">Your Verification Status</h2>
            <VerificationBadge status={student.verificationStatus} size="md" />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Score</span>
                  <span className="font-semibold text-foreground">{student.verificationScore}/100</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${student.verificationScore}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Recent Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {student.projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
