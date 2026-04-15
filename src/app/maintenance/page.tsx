import { maintenanceTasks, properties, getContractor, getAppliance } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, Calendar, AlertTriangle, CheckCircle2, Clock, User, DollarSign, Leaf, Sun, Snowflake, CloudRain } from "lucide-react";

const seasonIcons: Record<string, React.ElementType> = {
  spring: Leaf,
  summer: Sun,
  fall: CloudRain,
  winter: Snowflake,
  any: Calendar,
};

const statusStyles: Record<string, string> = {
  overdue: "bg-red-100 text-red-700 border-red-200",
  scheduled: "bg-blue-100 text-blue-700 border-blue-200",
  pending: "bg-gray-100 text-gray-600 border-gray-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

const priorityStyles: Record<string, string> = {
  high: "bg-red-50 text-red-600",
  medium: "bg-amber-50 text-amber-600",
  low: "bg-gray-50 text-gray-500",
};

export default function MaintenancePage() {
  const overdue = maintenanceTasks.filter((t) => t.status === "overdue");
  const scheduled = maintenanceTasks.filter((t) => t.status === "scheduled");
  const pending = maintenanceTasks.filter((t) => t.status === "pending");
  const completed = maintenanceTasks.filter((t) => t.status === "completed");

  const sections = [
    { title: "Overdue", tasks: overdue, accent: "text-red-600" },
    { title: "Scheduled", tasks: scheduled, accent: "text-blue-600" },
    { title: "Upcoming", tasks: pending, accent: "text-gray-700" },
    { title: "Completed", tasks: completed, accent: "text-emerald-600" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Maintenance Planner</h1>
          <p className="text-sm text-gray-500 mt-1">{maintenanceTasks.length} tasks across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + Add Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-red-600">{overdue.length}</p>
            <p className="text-xs text-gray-500 mt-1">Overdue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{scheduled.length}</p>
            <p className="text-xs text-gray-500 mt-1">Scheduled</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-600">{pending.length}</p>
            <p className="text-xs text-gray-500 mt-1">Upcoming</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{completed.length}</p>
            <p className="text-xs text-gray-500 mt-1">Completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Task Lists */}
      {sections.map(({ title, tasks, accent }) => {
        if (tasks.length === 0) return null;
        return (
          <div key={title}>
            <h2 className={`text-sm font-semibold uppercase tracking-wider mb-3 ${accent}`}>
              {title} ({tasks.length})
            </h2>
            <div className="space-y-2">
              {tasks.map((task) => {
                const property = properties.find((p) => p.id === task.propertyId);
                const contractor = task.linkedContractorId ? getContractor(task.linkedContractorId) : null;
                const appliance = task.applianceId ? getAppliance(task.applianceId) : null;
                const SeasonIcon = seasonIcons[task.season] || Calendar;

                return (
                  <Card key={task.id} className="hover:shadow-sm transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${task.status === "overdue" ? "bg-red-50" : task.status === "scheduled" ? "bg-blue-50" : "bg-gray-50"}`}>
                          <Wrench className={`w-5 h-5 ${task.status === "overdue" ? "text-red-500" : task.status === "scheduled" ? "text-blue-500" : "text-gray-400"}`} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm font-semibold text-gray-900">{task.description}</h3>
                            <Badge className={`text-[10px] py-0 ${statusStyles[task.status]}`}>{task.status}</Badge>
                            <Badge className={`text-[10px] py-0 ${priorityStyles[task.priority]}`}>{task.priority}</Badge>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <SeasonIcon className="w-3 h-3" />
                              {task.season !== "any" ? task.season.charAt(0).toUpperCase() + task.season.slice(1) : "Year-round"} · {task.frequency}
                            </span>
                            <span className="text-gray-300">|</span>
                            <span>{property?.name}</span>
                            {appliance && (
                              <>
                                <span className="text-gray-300">|</span>
                                <span>{appliance.name}</span>
                              </>
                            )}
                            {task.diyOrContractor === "contractor" && contractor && (
                              <>
                                <span className="text-gray-300">|</span>
                                <span className="flex items-center gap-1">
                                  <User className="w-3 h-3" />
                                  {contractor.company}
                                </span>
                              </>
                            )}
                            {task.diyOrContractor === "diy" && (
                              <>
                                <span className="text-gray-300">|</span>
                                <span className="text-emerald-600 font-medium">DIY</span>
                              </>
                            )}
                          </div>

                          <div className="flex items-center gap-4 mt-2 text-xs">
                            {task.lastCompleted && (
                              <span className="text-gray-400">
                                Last: {new Date(task.lastCompleted).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </span>
                            )}
                            <span className={`font-medium ${task.status === "overdue" ? "text-red-600" : "text-gray-600"}`}>
                              Due: {new Date(task.nextDue).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                            </span>
                            {task.estimatedCost > 0 && (
                              <span className="text-gray-500 flex items-center gap-1">
                                <DollarSign className="w-3 h-3" />
                                Est. ${task.estimatedCost}
                              </span>
                            )}
                          </div>

                          {task.notes && (
                            <p className="text-xs text-gray-400 mt-1.5 italic">{task.notes}</p>
                          )}
                        </div>

                        <button className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors font-medium flex-shrink-0">
                          {task.status === "overdue" || task.status === "pending" ? "Mark Done" : "View"}
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
