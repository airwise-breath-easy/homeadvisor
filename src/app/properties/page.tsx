import { properties, appliances, getOverdueTaskCount, getTotalExpensesByProperty } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Cpu, DollarSign, AlertTriangle, CheckCircle2, MapPin, Calendar, Ruler, BedDouble, Bath } from "lucide-react";
import Link from "next/link";

export default function PropertiesPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your home portfolio</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + Add Property
        </button>
      </div>

      <div className="grid gap-6">
        {properties.map((property) => {
          const propAppliances = appliances.filter((a) => a.propertyId === property.id);
          const overdueCount = getOverdueTaskCount(property.id);
          const totalExpenses = getTotalExpensesByProperty(property.id);

          return (
            <Link key={property.id} href={`/properties/${property.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Property Image Placeholder */}
                    <div className="w-full lg:w-48 h-32 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-12 h-12 text-emerald-300" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{property.name}</h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {property.address}
                          </p>
                        </div>
                        <Badge variant="outline" className="capitalize">{property.type}</Badge>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          Built {property.yearBuilt}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Ruler className="w-4 h-4 text-gray-400" />
                          {property.squareFeet.toLocaleString()} sq ft
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <BedDouble className="w-4 h-4 text-gray-400" />
                          {property.bedrooms} bed / {property.bathrooms} bath
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Cpu className="w-4 h-4 text-gray-400" />
                          {propAppliances.length} appliances
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-1.5 text-sm">
                          <DollarSign className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">${totalExpenses.toLocaleString()} spent</span>
                        </div>
                        {overdueCount > 0 ? (
                          <div className="flex items-center gap-1.5 text-sm">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                            <span className="text-amber-600 font-medium">{overdueCount} overdue tasks</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span className="text-emerald-600">Maintenance on track</span>
                          </div>
                        )}
                        <div className="text-sm text-gray-500">
                          Purchased {new Date(property.purchaseDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} for ${property.purchasePrice.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
