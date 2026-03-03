import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import TagInput from "@/components/forms/TagInput";
import ProjectCard from "@/components/cards/ProjectCard";
import { mockStudents } from "@/mock/data";
import { motion } from "framer-motion";
import { Upload, Plus, X } from "lucide-react";

const student = mockStudents[0];

export default function StudentProfile() {
  const [skills, setSkills] = useState(student.skills);
  const [showModal, setShowModal] = useState(false);

  return (
    <MainLayout>
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Edit Profile</h1>
          <p className="text-muted-foreground mt-1">Update your campus profile information</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">Full Name</label>
              <input defaultValue={student.name} className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Department</label>
              <input defaultValue={student.department} className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Bio</label>
            <textarea defaultValue={student.bio} rows={3} className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Skills</label>
            <TagInput tags={skills} onChange={setSkills} />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Resume</label>
            <div className="mt-1.5 border-2 border-dashed border-input rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground mt-1">PDF, DOC up to 5MB</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm"
          >
            Save Changes
          </motion.button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Projects</h2>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
            >
              <Plus className="w-4 h-4" /> Add Project
            </motion.button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {student.projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>

        {/* Add Project Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm" onClick={() => setShowModal(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card border border-border rounded-2xl p-6 w-full max-w-md mx-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Add Project</h3>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); setShowModal(false); }} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Project Name</label>
                  <input className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <textarea rows={3} className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Link</label>
                  <input placeholder="https://..." className="w-full mt-1.5 px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <motion.button whileTap={{ scale: 0.98 }} type="submit" className="w-full py-2.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm">
                  Add Project
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
