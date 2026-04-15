import { outdoorItems, properties } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TreePine, Leaf, Sun, Snowflake, CloudRain, Calendar, Wrench, Building2 } from "lucide-react";

const seasonConfig: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  spring: { icon: Leaf, color: "text-green-600", bg: "bg-green-50", label: "Spring" },
  summer: { icon: Sun, color: "text-amber-600", bg: "bg-amber-50", label: "Summer" },
  fall: { icon: CloudRain, color: "text-orange-600", bg: "bg-orange-50", label: "Fall" },
  winter: { icon: Snowflake, color: "text-blue-600", bg: "bg-blue-50", label: "Winter" },
  "year-round": { icon: Calendar, color: "text-gray-600", bg: "bg-gray-50", label: "Year-Round" },
};

const categoryIcons: Record<string, string> = {
  "Lawn Care": "bg-green-50",
  Garden: "bg-pink-50",
  Irrigation: "bg-blue-50",
  Equipment: "bg-gray-50",
  Waterfront: "bg-cyan-50",
};

export default function OutdoorPage() {
  const categories = [...new Set(outdoorItems.map((o) => o.category))];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Outdoor & Lawn</h1>
          <p className="text-sm text-gray-500 mt-1">{outdoorItems.length} items across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + Add Item
        </button>
      </div>

      {/* Season Overview */}
      <div className="grid grid-cols-4 gap-4">
        {(["spring", "summer", "fall", "winter"] as const).map((season) => {
          const config = seasonConfig[season];
          const Icon = config.icon;
          const count = outdoorItems.filter((o) => o.season === season).length;
          return (
            <Card key={season}>
              <CardContent className="p-4 text-center">
                <Icon className={`w-6 h-6 mx-auto ${config.color}`} />
                <p className="text-2xl font-bold text-gray-900 mt-1">{count}</p>
                <p className="text-xs text-gray-500 mt-1">{config.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* By Property */}
      {properties.map((property) => {
        const propItems = outdoorItems.filter((o) => o.propertyId === property.id);
        if (propItems.length === 0) return null;

        const propCategories = [...new Set(propItems.map((o) => o.category))];

        return (
          <div key={property.id}>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-4 h-4 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-800">{property.name}</h2>
            </div>

            {propCategories.map((category) => {
              const catItems = propItems.filter((o) => o.category === category);
              return (
                <div key={category} className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{category}</h3>
                  <div className="space-y-2">
                    {catItems.map((item) => {
                      const config = seasonConfig[item.season];
                      const Icon = config.icon;

                      return (
                        <Card key={item.id} className="hover:shadow-sm transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-4">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${config.bg}`}>
                                <Icon className={`w-5 h-5 ${config.color}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="text-sm font-semibold text-gray-900">{item.name}</h4>
                                  <Badge className={`text-[10px] py-0 ${config.bg} ${config.color}`}>{config.label}</Badge>
                                  {item.frequency && (
                                    <Badge variant="secondary" className="text-[10px] py-0">{item.frequency}</Badge>
                                  )}
                                </div>
                                <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                                <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                                  {item.lastCompleted && (
                                    <span>Last: {new Date(item.lastCompleted).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                                  )}
                                  {item.nextDue && (
                                    <span className="text-gray-600 font-medium">
                                      Next: {new Date(item.nextDue).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                    </span>
                                  )}
                                </div>
                                {item.notes && <p className="text-xs text-gray-400 mt-1 italic">{item.notes}</p>}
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
      })}
    </div>
  );
}
