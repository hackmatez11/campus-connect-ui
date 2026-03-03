import { Link } from "react-router-dom";
import type { Student } from "@/mock/data";
import VerificationBadge from "@/components/ui/VerificationBadge";

export default function StudentCard({ student }: { student: Student }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-all hover:-translate-y-0.5">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-lg shrink-0">
          {student.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link to={`/profile/${student.username}`} className="font-semibold text-foreground hover:text-primary transition-colors truncate">
              {student.name}
            </Link>
            <VerificationBadge status={student.verificationStatus} size="sm" />
          </div>
          <p className="text-sm text-muted-foreground">{student.department} · {student.year}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {student.skills.slice(0, 3).map((skill) => (
              <span key={skill} className="text-xs px-2 py-0.5 bg-primary/5 text-primary rounded-full border border-primary/10">
                {skill}
              </span>
            ))}
            {student.skills.length > 3 && (
              <span className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded-full">
                +{student.skills.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
