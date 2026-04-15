import { reminders, properties } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, Clock, CheckCircle2, AlertTriangle, Pause, X, Plus } from "lucide-react";

const statusConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  active: { icon: Bell, color: "text-blue-600", bg: "bg-blue-50" },
  snoozed: { icon: Pause, color: "text-amber-600", bg: "bg-amber-50" },
  completed: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  dismissed: { icon: X, color: "text-gray-400", bg: "bg-gray-50" },
};

const priorityStyles: Record<string, string> = {
  high: "bg-red-50 text-red-600",
  medium: "bg-amber-50 text-amber-600",
  low: "bg-gray-50 text-gray-500",
};

export default function RemindersPage() {
  const active = reminders.filter((r) => r.status === "active");
  const snoozed = reminders.filter((r) => r.status === "snoozed");
  const completed = reminders.filter((r) => r.status === "completed");

  const today = new Date("2026-04-15");
  const overdue = active.filter((r) => new Date(r.dueDate) <= today);
  const upcoming = active.filter((r) => new Date(r.dueDate) > today).sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reminders & Renewals</h1>
          <p className="text-sm text-gray-500 mt-1">{reminders.length} reminders across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Reminder
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-red-600">{overdue.length}</p>
            <p className="text-xs text-gray-500 mt-1">Due Today / Overdue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{upcoming.length}</p>
            <p className="text-xs text-gray-500 mt-1">Upcoming</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{snoozed.length}</p>
            <p className="text-xs text-gray-500 mt-1">Snoozed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{completed.length}</p>
            <p className="text-xs text-gray-500 mt-1">Completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Overdue / Today */}
      {overdue.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-red-600 uppercase tracking-wider mb-3">Due Today / Overdue ({overdue.length})</h2>
          <div className="space-y-2">
            {overdue.map((reminder) => (
              <ReminderCard key={reminder.id} reminder={reminder} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">Upcoming ({upcoming.length})</h2>
          <div className="space-y-2">
            {upcoming.map((reminder) => (
              <ReminderCard key={reminder.id} reminder={reminder} />
            ))}
          </div>
        </div>
      )}

      {/* Snoozed */}
      {snoozed.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-amber-600 uppercase tracking-wider mb-3">Snoozed ({snoozed.length})</h2>
          <div className="space-y-2">
            {snoozed.map((reminder) => (
              <ReminderCard key={reminder.id} reminder={reminder} />
            ))}
          </div>
        </div>
      )}

      {/* Completed */}
      {completed.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">Completed ({completed.length})</h2>
          <div className="space-y-2">
            {completed.map((reminder) => (
              <ReminderCard key={reminder.id} reminder={reminder} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ReminderCard({ reminder }: { reminder: typeof reminders[0] }) {
  const property = properties.find((p) => p.id === reminder.propertyId);
  const config = statusConfig[reminder.status];
  const Icon = config.icon;
  const daysUntil = Math.ceil((new Date(reminder.dueDate).getTime() - new Date("2026-04-15").getTime()) / (1000 * 60 * 60 * 24));

  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${config.bg}`}>
            <Icon className={`w-5 h-5 ${config.color}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-gray-900">{reminder.description}</h3>
              <Badge className={`text-[10px] py-0 ${priorityStyles[reminder.priority]}`}>{reminder.priority}</Badge>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
              <span>{property?.name}</span>
              <span className="text-gray-300">|</span>
              <span>{reminder.category}</span>
              <span className="text-gray-300">|</span>
              <span>Due: {new Date(reminder.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`text-sm font-medium ${daysUntil <= 0 ? "text-red-600" : daysUntil <= 7 ? "text-amber-600" : "text-gray-500"}`}>
              {daysUntil <= 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `${daysUntil} days`}
            </span>
            {reminder.status === "active" && (
              <div className="flex gap-1">
                <button className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors font-medium">
                  Done
                </button>
                <button className="text-xs bg-gray-50 text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                  Snooze
                </button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
