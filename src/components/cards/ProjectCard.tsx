import type { Project } from "@/mock/data";
import { ExternalLink } from "lucide-react";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-all hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <h3 className="font-semibold text-foreground">{project.title}</h3>
        {project.link && (
          <a href={project.link} className="text-muted-foreground hover:text-primary transition-colors">
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
      <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {project.tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-0.5 bg-accent text-accent-foreground rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
