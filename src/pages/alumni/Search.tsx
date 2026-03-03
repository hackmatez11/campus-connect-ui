import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import StudentCard from "@/components/cards/StudentCard";
import { mockStudents } from "@/mock/data";
import { Search, Filter } from "lucide-react";

export default function AlumniSearch() {
  const [query, setQuery] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [dept, setDept] = useState("");

  const filtered = mockStudents.filter((s) => {
    if (query && !s.name.toLowerCase().includes(query.toLowerCase()) && !s.skills.some((sk) => sk.toLowerCase().includes(query.toLowerCase()))) return false;
    if (verifiedOnly && s.verificationStatus !== "verified" && s.verificationStatus !== "gold") return false;
    if (dept && s.department !== dept) return false;
    return true;
  });

  const departments = [...new Set(mockStudents.map((s) => s.department))];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Talent Search</h1>
          <p className="text-muted-foreground mt-1">Find and connect with verified campus talent</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or skill..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">All Departments</option>
            {departments.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground cursor-pointer">
            <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="rounded" />
            Verified Only
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-2 text-center py-16">
              <Filter className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
              <p className="text-muted-foreground">No students match your filters</p>
            </div>
          ) : (
            filtered.map((s) => <StudentCard key={s.id} student={s} />)
          )}
        </div>
      </div>
    </MainLayout>
  );
}
