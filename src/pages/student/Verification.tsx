import MainLayout from "@/components/layout/MainLayout";
import VerificationBadge from "@/components/ui/VerificationBadge";
import { mockScoreHistory, mockStudents } from "@/mock/data";
import { motion } from "framer-motion";

const student = mockStudents[0];

export default function StudentVerification() {
  return (
    <MainLayout>
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Verification Center</h1>
          <p className="text-muted-foreground mt-1">Track your skill verification progress</p>
        </div>

        {/* Status Card */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Current Status</h2>
            <VerificationBadge status={student.verificationStatus} size="md" />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Verification Score</span>
                <span className="font-semibold text-foreground">{student.verificationScore}/100</span>
              </div>
              <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${student.verificationScore}%` }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center pt-4 border-t border-border">
            <div>
              <p className="text-2xl font-bold text-foreground">{student.verificationScore}</p>
              <p className="text-xs text-muted-foreground">Best Score</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockScoreHistory.length}</p>
              <p className="text-xs text-muted-foreground">Attempts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">90+</p>
              <p className="text-xs text-muted-foreground">Gold Badge</p>
            </div>
          </div>
        </div>

        {/* Score History */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Score History</h2>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Score</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockScoreHistory.map((h) => (
                  <tr key={h.id} className="border-b border-border last:border-0">
                    <td className="py-3 px-4 text-foreground">{h.date}</td>
                    <td className="py-3 px-4 font-semibold text-foreground">{h.score}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        h.status === "Verified" ? "badge-verified" : h.status === "Passed" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                      }`}>
                        {h.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="px-6 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm"
        >
          Take Assessment
        </motion.button>
      </div>
    </MainLayout>
  );
}
