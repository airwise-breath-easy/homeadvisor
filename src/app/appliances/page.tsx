import { appliances, properties, getContractor } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Star, AlertTriangle, CheckCircle2, Clock, Wrench, ChevronRight } from "lucide-react";
import Link from "next/link";

const statusConfig = {
  good: { label: "Good", color: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
  warning: { label: "Attention", color: "bg-amber-100 text-amber-700", icon: AlertTriangle },
  critical: { label: "Critical", color: "bg-red-100 text-red-700", icon: AlertTriangle },
};

export default function AppliancesPage() {
  const categories = [...new Set(appliances.map((a) => a.category))];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Systems & Appliances</h1>
          <p className="text-sm text-gray-500 mt-1">{appliances.length} items across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + Add Appliance
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{appliances.filter((a) => a.status === "good").length}</p>
            <p className="text-xs text-gray-500 mt-1">Good Condition</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{appliances.filter((a) => a.status === "warning").length}</p>
            <p className="text-xs text-gray-500 mt-1">Need Attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{appliances.filter((a) => new Date(a.warrantyExpiry) > new Date("2026-04-15")).length}</p>
            <p className="text-xs text-gray-500 mt-1">Under Warranty</p>
          </CardContent>
        </Card>
      </div>

      {/* By Category */}
      {categories.map((category) => {
        const categoryAppliances = appliances.filter((a) => a.category === category);
        return (
          <div key={category}>
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{category}</h2>
            <div className="space-y-2">
              {categoryAppliances.map((appliance) => {
                const property = properties.find((p) => p.id === appliance.propertyId);
                const contractor = appliance.linkedContractorId ? getContractor(appliance.linkedContractorId) : null;
                const status = statusConfig[appliance.status];
                const warrantyActive = new Date(appliance.warrantyExpiry) > new Date("2026-04-15");
                const daysSinceService = Math.floor((new Date("2026-04-15").getTime() - new Date(appliance.lastServiced).getTime()) / (1000 * 60 * 60 * 24));

                return (
                  <Link key={appliance.id} href={`/appliances/${appliance.id}`}>
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${appliance.status === "good" ? "bg-emerald-50" : "bg-amber-50"}`}>
                            <Cpu className={`w-5 h-5 ${appliance.status === "good" ? "text-emerald-500" : "text-amber-500"}`} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-semibold text-gray-900">{appliance.name}</h3>
                              <Badge className={`text-[10px] py-0 ${status.color}`}>{status.label}</Badge>
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5">
                              {appliance.brand} · {appliance.modelNumber} · {property?.name}
                            </p>
                          </div>

                          <div className="hidden sm:flex items-center gap-6 text-xs text-gray-500">
                            <div className="text-right">
                              <p className="text-gray-400">Warranty</p>
                              <p className={warrantyActive ? "text-emerald-600 font-medium" : "text-red-500 font-medium"}>
                                {warrantyActive ? "Active" : "Expired"}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-gray-400">Last Serviced</p>
                              <p>{daysSinceService} days ago</p>
                            </div>
                            {contractor && (
                              <div className="text-right">
                                <p className="text-gray-400">Contractor</p>
                                <p className="text-gray-700">{contractor.company.split(" ")[0]}</p>
                              </div>
                            )}
                          </div>

                          <ChevronRight className="w-4 h-4 text-gray-300" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
