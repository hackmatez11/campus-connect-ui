import { useParams } from "react-router-dom";
import PublicLayout from "@/components/layout/PublicLayout";
import VerificationBadge from "@/components/ui/VerificationBadge";
import ProjectCard from "@/components/cards/ProjectCard";
import { mockStudents } from "@/mock/data";
import { Github, Mail, MapPin } from "lucide-react";

export default function Portfolio() {
  const { username } = useParams();
  const student = mockStudents.find((s) => s.username === username) || mockStudents[0];

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        {/* Header */}
        <div className="bg-card border border-border rounded-2xl p-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-3xl font-bold shrink-0">
              {student.name.charAt(0)}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <h1 className="text-2xl font-bold text-foreground">{student.name}</h1>
                <VerificationBadge status={student.verificationStatus} size="md" />
              </div>
              <p className="text-muted-foreground mt-1">{student.department} · Class of {student.year}</p>
              <p className="text-sm text-muted-foreground mt-2 max-w-lg">{student.bio}</p>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-4">
                {student.github && (
                  <a href={student.github} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity">
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                )}
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border text-foreground text-sm font-medium hover:bg-accent transition-colors">
                  <Mail className="w-4 h-4" /> Contact
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {student.skills.map((skill) => (
              <span key={skill} className="px-3 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/10">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-3">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {student.projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
