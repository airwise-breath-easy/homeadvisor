import { storageItems, properties } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, MapPin, DollarSign, CalendarClock, Building2, Box } from "lucide-react";

export default function StoragePage() {
  const totalValue = storageItems.reduce((s, i) => s + i.estimatedValue, 0);
  const totalItems = storageItems.reduce((s, i) => s + i.quantity, 0);
  const seasonalCount = storageItems.filter((i) => i.seasonal).length;
  const locations = [...new Set(storageItems.map((i) => i.location))];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Storage Inventory</h1>
          <p className="text-sm text-gray-500 mt-1">{storageItems.length} entries across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + Add Item
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{storageItems.length}</p>
            <p className="text-xs text-gray-500 mt-1">Stored Items</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">${totalValue.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Total Est. Value</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{seasonalCount}</p>
            <p className="text-xs text-gray-500 mt-1">Seasonal Items</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-600">{locations.length}</p>
            <p className="text-xs text-gray-500 mt-1">Storage Locations</p>
          </CardContent>
        </Card>
      </div>

      {/* By Property and Location */}
      {properties.map((property) => {
        const propItems = storageItems.filter((i) => i.propertyId === property.id);
        if (propItems.length === 0) return null;

        const propLocations = [...new Set(propItems.map((i) => i.location))];

        return (
          <div key={property.id}>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-4 h-4 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-800">{property.name}</h2>
            </div>

            {propLocations.map((location) => {
              const locItems = propItems.filter((i) => i.location === location);
              const locValue = locItems.reduce((s, i) => s + i.estimatedValue, 0);

              return (
                <div key={location} className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{location}</h3>
                      <span className="text-xs text-gray-300">({locItems.length} items)</span>
                    </div>
                    <span className="text-xs text-gray-500">Value: ${locValue.toLocaleString()}</span>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {locItems.map((item) => (
                      <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Package className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
                                {item.seasonal && (
                                  <Badge variant="outline" className="text-[10px] py-0 border-blue-200 text-blue-600 flex-shrink-0">
                                    <CalendarClock className="w-2.5 h-2.5 mr-0.5" /> Seasonal
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>

                              <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                                <span className="flex items-center gap-1">
                                  <Box className="w-3 h-3" /> Qty: {item.quantity}
                                </span>
                                <span className="flex items-center gap-1">
                                  <DollarSign className="w-3 h-3" /> ${item.estimatedValue.toLocaleString()}
                                </span>
                                {item.seasonReminder && (
                                  <span className="text-blue-500">Reminder: {item.seasonReminder}</span>
                                )}
                              </div>

                              {item.notes && (
                                <p className="text-[10px] text-gray-400 mt-1.5 italic">{item.notes}</p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}

      {/* Insurance Export Banner */}
      <Card className="border-blue-100 bg-blue-50/50">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-800">Insurance Home Inventory Report</p>
            <p className="text-xs text-blue-600 mt-0.5">Export a complete inventory of stored items with estimated values for insurance documentation.</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            Export Report
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
