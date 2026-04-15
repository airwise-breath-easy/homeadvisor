import {
  properties,
  appliances,
  maintenanceTasks,
  contractors,
  expenses,
  projects,
  reminders,
  getOverdueTaskCount,
  getTotalExpensesByProperty,
} from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Cpu,
  Wrench,
  Users,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Bell,
  FolderKanban,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  href,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  trend?: string;
  href: string;
}) {
  return (
    <Link href={href}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
              <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
            </div>
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
              <Icon className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function Dashboard() {
  const overdueCount = maintenanceTasks.filter(
    (t) => t.status === "overdue"
  ).length;
  const scheduledCount = maintenanceTasks.filter(
    (t) => t.status === "scheduled"
  ).length;
  const activeReminders = reminders.filter((r) => r.status === "active");
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Overview across {properties.length} properties
        </p>
      </div>

      {overdueCount > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-amber-800">
              {overdueCount} overdue maintenance{" "}
              {overdueCount === 1 ? "task" : "tasks"}
            </p>
            <p className="text-xs text-amber-600 mt-0.5">
              Review and schedule these to keep your home in top condition.
            </p>
          </div>
          <Link
            href="/maintenance"
            className="text-sm font-medium text-amber-700 hover:text-amber-900"
          >
            View →
          </Link>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Properties"
          value={properties.length}
          subtitle="Managed properties"
          icon={Building2}
          href="/properties"
        />
        <StatCard
          title="Appliances"
          value={appliances.length}
          subtitle={`${appliances.filter((a) => a.status === "warning").length} need attention`}
          icon={Cpu}
          href="/appliances"
        />
        <StatCard
          title="Contractors"
          value={contractors.length}
          subtitle={`${contractors.filter((c) => c.preferred).length} preferred`}
          icon={Users}
          href="/contractors"
        />
        <StatCard
          title="YTD Spending"
          value={`$${totalExpenses.toLocaleString()}`}
          subtitle="Across all properties"
          icon={DollarSign}
          href="#"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Your Properties</h2>
          <Link
            href="/properties"
            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
          >
            View All →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {properties.map((property) => {
            const propAppliances = appliances.filter(
              (a) => a.propertyId === property.id
            );
            const propOverdue = getOverdueTaskCount(property.id);
            const propExpenses = getTotalExpensesByProperty(property.id);
            const propReminders = reminders.filter(
              (r) => r.propertyId === property.id && r.status === "active"
            );
            const propProjects = projects.filter(
              (p) =>
                p.propertyId === property.id &&
                p.status !== "complete" &&
                p.status !== "idea"
            );

            return (
              <Link key={property.id} href={`/properties/${property.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{property.name}</CardTitle>
                        <CardDescription className="text-xs mt-0.5">
                          {property.address}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="text-xs capitalize">
                        {property.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Cpu className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-gray-600">
                          {propAppliances.length} appliances
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-gray-600">
                          ${propExpenses.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        {propOverdue > 0 ? (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                            <span className="text-amber-600 font-medium">
                              {propOverdue} overdue
                            </span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-600">All on track</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Bell className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-gray-600">
                          {propReminders.length} reminders
                        </span>
                      </div>
                    </div>

                    {propProjects.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <FolderKanban className="w-3 h-3" />
                          {propProjects.map((p) => (
                            <Badge
                              key={p.id}
                              variant="secondary"
                              className="text-[10px] py-0"
                            >
                              {p.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="w-4 h-4 text-gray-400" />
              Upcoming Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeReminders.slice(0, 5).map((reminder) => {
                const property = properties.find(
                  (p) => p.id === reminder.propertyId
                );
                const daysUntil = Math.ceil(
                  (new Date(reminder.dueDate).getTime() - new Date("2026-04-15").getTime()) /
                    (1000 * 60 * 60 * 24)
                );
                return (
                  <div
                    key={reminder.id}
                    className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          daysUntil <= 7
                            ? "bg-red-500"
                            : daysUntil <= 30
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        }`}
                      />
                      <div>
                        <p className="text-sm text-gray-700">
                          {reminder.description}
                        </p>
                        <p className="text-xs text-gray-400">{property?.name}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap ${
                        daysUntil <= 0
                          ? "text-red-600"
                          : daysUntil <= 7
                          ? "text-red-500"
                          : "text-gray-500"
                      }`}
                    >
                      {daysUntil <= 0
                        ? "Today"
                        : daysUntil === 1
                        ? "Tomorrow"
                        : `${daysUntil} days`}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Wrench className="w-4 h-4 text-gray-400" />
                Maintenance Status
              </CardTitle>
              <Link
                href="/maintenance"
                className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
              >
                View All →
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <p className="text-2xl font-bold text-red-600">{overdueCount}</p>
                <p className="text-xs text-red-500 mt-1">Overdue</p>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">
                  {scheduledCount}
                </p>
                <p className="text-xs text-blue-500 mt-1">Scheduled</p>
              </div>
              <div className="text-center p-3 bg-emerald-50 rounded-lg">
                <p className="text-2xl font-bold text-emerald-600">
                  {maintenanceTasks.filter((t) => t.status === "completed").length}
                </p>
                <p className="text-xs text-emerald-500 mt-1">Completed</p>
              </div>
            </div>
            <div className="space-y-2">
              {maintenanceTasks
                .filter(
                  (t) => t.status === "overdue" || t.status === "scheduled"
                )
                .slice(0, 4)
                .map((task) => {
                  const property = properties.find(
                    (p) => p.id === task.propertyId
                  );
                  return (
                    <div
                      key={task.id}
                      className="flex items-center justify-between py-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            task.status === "overdue"
                              ? "destructive"
                              : "secondary"
                          }
                          className="text-[10px] py-0"
                        >
                          {task.status}
                        </Badge>
                        <span className="text-sm text-gray-600 truncate max-w-[200px]">
                          {task.description}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap">
                        {property?.name?.split(" ")[0]}
                      </span>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
