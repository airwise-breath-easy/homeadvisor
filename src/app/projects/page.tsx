import { projects, properties, getContractor } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FolderKanban, Calendar, DollarSign, User, AlertTriangle } from "lucide-react";

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  idea: { label: "Idea", color: "text-gray-600", bg: "bg-gray-100" },
  planning: { label: "Planning", color: "text-blue-600", bg: "bg-blue-100" },
  bidding: { label: "Bidding", color: "text-purple-600", bg: "bg-purple-100" },
  "in-progress": { label: "In Progress", color: "text-amber-600", bg: "bg-amber-100" },
  "on-hold": { label: "On Hold", color: "text-red-600", bg: "bg-red-100" },
  complete: { label: "Complete", color: "text-emerald-600", bg: "bg-emerald-100" },
};

const priorityStyles: Record<string, string> = {
  high: "bg-red-50 text-red-600",
  medium: "bg-amber-50 text-amber-600",
  low: "bg-gray-50 text-gray-500",
};

export default function ProjectsPage() {
  const totalBudget = projects.reduce((s, p) => s + p.budget, 0);
  const totalSpent = projects.reduce((s, p) => s + p.spent, 0);
  const activeCount = projects.filter((p) => !["idea", "complete"].includes(p.status)).length;

  const columns = ["idea", "planning", "bidding", "in-progress", "on-hold", "complete"];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">{projects.length} projects across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{activeCount}</p>
            <p className="text-xs text-gray-500 mt-1">Active Projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">${totalBudget.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Total Budget</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">${totalSpent.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Total Spent</p>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {columns.map((col) => {
          const config = statusConfig[col];
          const colProjects = projects.filter((p) => p.status === col);
          return (
            <div key={col}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${config.bg} ${config.color}`} style={{ backgroundColor: "currentColor" }} />
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{config.label}</span>
                <span className="text-xs text-gray-400">({colProjects.length})</span>
              </div>
              <div className="space-y-2 min-h-[100px]">
                {colProjects.map((project) => {
                  const property = properties.find((p) => p.id === project.propertyId);
                  return (
                    <Card key={project.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-3">
                        <Badge className={`text-[10px] py-0 mb-2 ${priorityStyles[project.priority]}`}>{project.priority}</Badge>
                        <h3 className="text-sm font-semibold text-gray-900">{project.name}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">{property?.name}</p>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{project.description}</p>
                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                          <span className="text-xs font-medium text-gray-700">${project.budget.toLocaleString()}</span>
                          {project.targetCompletion && (
                            <span className="text-[10px] text-gray-400">
                              {new Date(project.targetCompletion).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                            </span>
                          )}
                        </div>
                        {project.percentComplete > 0 && (
                          <div className="mt-2">
                            <div className="w-full bg-gray-100 rounded-full h-1.5">
                              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${project.percentComplete}%` }} />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Details List */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">All Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {projects.map((project) => {
              const property = properties.find((p) => p.id === project.propertyId);
              const config = statusConfig[project.status];
              const budgetPercent = project.budget > 0 ? Math.round((project.spent / project.budget) * 100) : 0;

              return (
                <div key={project.id} className="flex items-start gap-4 py-3 border-b border-gray-50 last:border-0">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.bg}`}>
                    <FolderKanban className={`w-5 h-5 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-gray-900">{project.name}</h3>
                      <Badge className={`text-[10px] py-0 ${config.bg} ${config.color}`}>{config.label}</Badge>
                      <Badge className={`text-[10px] py-0 ${priorityStyles[project.priority]}`}>{project.priority}</Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{property?.name} · {project.category}</p>
                    <p className="text-xs text-gray-400 mt-1">{project.description}</p>
                    {project.notes && <p className="text-xs text-gray-400 mt-1 italic">{project.notes}</p>}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-semibold text-gray-900">${project.budget.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">budget</p>
                    {project.spent > 0 && (
                      <div className="mt-1">
                        <p className="text-xs text-emerald-600">${project.spent.toLocaleString()} spent</p>
                        <div className="w-20 bg-gray-100 rounded-full h-1 mt-1">
                          <div className={`h-1 rounded-full ${budgetPercent > 90 ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(budgetPercent, 100)}%` }} />
                        </div>
                      </div>
                    )}
                    {project.targetCompletion && (
                      <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1 justify-end">
                        <Calendar className="w-2.5 h-2.5" />
                        Target: {new Date(project.targetCompletion).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
