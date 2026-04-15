import { utilities, properties } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Flame, Droplets, Wifi, Shield, DollarSign, ExternalLink, Phone, Building2, CreditCard } from "lucide-react";

const serviceIcons: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  Electric: { icon: Zap, color: "text-yellow-600", bg: "bg-yellow-50" },
  Gas: { icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
  Propane: { icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
  "Water/Sewer": { icon: Droplets, color: "text-blue-500", bg: "bg-blue-50" },
  Internet: { icon: Wifi, color: "text-purple-500", bg: "bg-purple-50" },
  "Security Monitoring": { icon: Shield, color: "text-emerald-500", bg: "bg-emerald-50" },
};

export default function UtilitiesPage() {
  const totalMonthly = utilities.filter((u) => u.status === "active").reduce((s, u) => s + u.monthlyAverage, 0);
  const autoPayCount = utilities.filter((u) => u.autoPay).length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Utilities Manager</h1>
          <p className="text-sm text-gray-500 mt-1">{utilities.length} accounts across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + Add Utility
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">${totalMonthly.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Est. Monthly Total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{autoPayCount}</p>
            <p className="text-xs text-gray-500 mt-1">Auto-Pay Enabled</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">${(totalMonthly * 12).toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Est. Annual Total</p>
          </CardContent>
        </Card>
      </div>

      {/* By Property */}
      {properties.map((property) => {
        const propUtilities = utilities.filter((u) => u.propertyId === property.id);
        const propMonthly = propUtilities.reduce((s, u) => s + u.monthlyAverage, 0);

        return (
          <div key={property.id}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-gray-400" />
                <h2 className="text-sm font-semibold text-gray-700">{property.name}</h2>
              </div>
              <span className="text-sm text-gray-500">${propMonthly}/mo est.</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {propUtilities.map((utility) => {
                const si = serviceIcons[utility.serviceType] || serviceIcons.Electric;
                const Si = si.icon;

                return (
                  <Card key={utility.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${si.bg}`}>
                          <Si className={`w-5 h-5 ${si.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-semibold text-gray-900">{utility.serviceType}</h3>
                            <Badge variant={utility.status === "active" ? "default" : "secondary"} className="text-[10px] py-0">
                              {utility.status}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">{utility.provider}</p>

                          <div className="mt-3 space-y-1.5 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Account</span>
                              <span className="font-mono text-gray-600">{utility.accountNumber}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Monthly Avg</span>
                              <span className="font-medium text-gray-900">${utility.monthlyAverage}/mo</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Due Date</span>
                              <span className="text-gray-600">{utility.dueDate}th of month</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Auto-Pay</span>
                              <span className={utility.autoPay ? "text-emerald-600 font-medium" : "text-gray-500"}>
                                {utility.autoPay ? "Yes" : "No"}
                              </span>
                            </div>
                          </div>

                          {utility.notes && (
                            <p className="text-[10px] text-gray-400 mt-2 italic">{utility.notes}</p>
                          )}

                          <div className="flex items-center gap-2 mt-3 pt-2 border-t border-gray-50">
                            <span className="text-xs text-gray-400 flex items-center gap-1 cursor-pointer hover:text-gray-600">
                              <Phone className="w-3 h-3" /> {utility.phone}
                            </span>
                            <span className="text-xs text-emerald-600 flex items-center gap-1 cursor-pointer hover:text-emerald-700">
                              <ExternalLink className="w-3 h-3" /> Website
                            </span>
                          </div>
                        </div>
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
