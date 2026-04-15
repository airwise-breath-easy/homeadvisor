import { contractors, properties } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Phone, Mail, Star, ShieldCheck, AlertTriangle, ChevronRight, Globe } from "lucide-react";
import Link from "next/link";

export default function ContractorsPage() {
  const categories = [...new Set(contractors.map((c) => c.category))];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contractor Rolodex</h1>
          <p className="text-sm text-gray-500 mt-1">{contractors.length} contractors & vendors</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          + Add Contractor
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{contractors.filter((c) => c.preferred).length}</p>
            <p className="text-xs text-gray-500 mt-1">Preferred</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{contractors.filter((c) => c.emergencyAvailable).length}</p>
            <p className="text-xs text-gray-500 mt-1">Emergency Available</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-600">{categories.length}</p>
            <p className="text-xs text-gray-500 mt-1">Categories</p>
          </CardContent>
        </Card>
      </div>

      {/* By Category */}
      {categories.map((category) => {
        const categoryContractors = contractors.filter((c) => c.category === category);
        return (
          <div key={category}>
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{category}</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {categoryContractors.map((contractor) => {
                const contractorProperties = properties.filter((p) =>
                  contractor.propertyIds.includes(p.id)
                );

                return (
                  <Link key={contractor.id} href={`/contractors/${contractor.id}`}>
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-bold text-blue-600">
                              {contractor.company.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-semibold text-gray-900 truncate">{contractor.company}</h3>
                              {contractor.preferred && (
                                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5">{contractor.contactPerson}</p>

                            <div className="flex flex-wrap items-center gap-2 mt-2">
                              <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${i < contractor.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}`}
                                  />
                                ))}
                              </div>
                              {contractor.emergencyAvailable && (
                                <Badge variant="outline" className="text-[10px] py-0 border-red-200 text-red-600">
                                  24/7
                                </Badge>
                              )}
                              {contractor.insured && (
                                <Badge variant="outline" className="text-[10px] py-0 border-emerald-200 text-emerald-600">
                                  <ShieldCheck className="w-2.5 h-2.5 mr-0.5" />
                                  Insured
                                </Badge>
                              )}
                            </div>

                            <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {contractor.phone}
                              </span>
                              <span className="text-gray-300">|</span>
                              <span>{contractor.averageCost}</span>
                            </div>

                            <div className="flex items-center gap-1.5 mt-2">
                              {contractorProperties.map((p) => (
                                <Badge key={p.id} variant="secondary" className="text-[10px] py-0">
                                  {p.name}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1" />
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
