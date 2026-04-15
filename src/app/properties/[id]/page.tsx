import { properties, getAppliancesForProperty, getMaintenanceForProperty, getContractorsForProperty, getExpensesForProperty, getProjectsForProperty, getRemindersForProperty } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Building2, MapPin, Calendar, Ruler, BedDouble, Bath, Flame, Snowflake, Droplets, Zap, Shield, Landmark, FileText, Cpu, Wrench, Users, DollarSign, ArrowLeft, AlertTriangle, CheckCircle2, Star } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  if (!property) notFound();

  const propAppliances = getAppliancesForProperty(id);
  const propMaintenance = getMaintenanceForProperty(id);
  const propContractors = getContractorsForProperty(id);
  const propExpenses = getExpensesForProperty(id);
  const propProjects = getProjectsForProperty(id);
  const propReminders = getRemindersForProperty(id);
  const overdueCount = propMaintenance.filter((t) => t.status === "overdue").length;
  const totalSpent = propExpenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <Link href="/properties" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back to Properties
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{property.name}</h1>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5" /> {property.address}
          </p>
        </div>
        <Badge variant="outline" className="capitalize self-start">{property.type}</Badge>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Cpu className="w-5 h-5 text-emerald-600 mx-auto" />
            <p className="text-2xl font-bold text-gray-900 mt-1">{propAppliances.length}</p>
            <p className="text-xs text-gray-500">Appliances</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            {overdueCount > 0 ? (
              <AlertTriangle className="w-5 h-5 text-amber-500 mx-auto" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
            )}
            <p className="text-2xl font-bold text-gray-900 mt-1">{overdueCount}</p>
            <p className="text-xs text-gray-500">Overdue Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-5 h-5 text-blue-600 mx-auto" />
            <p className="text-2xl font-bold text-gray-900 mt-1">{propContractors.length}</p>
            <p className="text-xs text-gray-500">Contractors</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <DollarSign className="w-5 h-5 text-gray-600 mx-auto" />
            <p className="text-2xl font-bold text-gray-900 mt-1">${totalSpent.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Total Spent</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Property Details */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Property Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              <DetailRow icon={Calendar} label="Year Built" value={String(property.yearBuilt)} />
              <DetailRow icon={Ruler} label="Square Footage" value={`${property.squareFeet.toLocaleString()} sq ft`} />
              <DetailRow icon={BedDouble} label="Bedrooms" value={String(property.bedrooms)} />
              <DetailRow icon={Bath} label="Bathrooms" value={String(property.bathrooms)} />
              <DetailRow icon={Ruler} label="Lot Size" value={property.lotSize} />
              <DetailRow icon={Flame} label="Heating" value={property.heatingType} />
              <DetailRow icon={Snowflake} label="Cooling" value={property.coolingType} />
              <DetailRow icon={Droplets} label="Water Source" value={property.waterSource} />
              <DetailRow icon={Droplets} label="Sewer/Waste" value={property.sewerType} />
              <DetailRow icon={Zap} label="Electrical" value={property.electricalPanel} />
            </div>
            {property.notes && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500"><span className="font-medium text-gray-700">Notes:</span> {property.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Insurance & Mortgage */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-500" /> Insurance
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Provider</span>
                <span className="font-medium">{property.insurance.provider}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Policy #</span>
                <span className="font-mono text-xs">{property.insurance.policyNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Premium</span>
                <span className="font-medium">${property.insurance.premium.toLocaleString()}/yr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Renewal</span>
                <span>{new Date(property.insurance.renewalDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Landmark className="w-4 h-4 text-emerald-500" /> Mortgage
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Lender</span>
                <span className="font-medium">{property.mortgage.lender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Payment</span>
                <span className="font-medium">${property.mortgage.monthlyPayment.toLocaleString()}/mo</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Purchase Price</span>
                <span>${property.purchasePrice.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Appliances Preview */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Appliances & Systems</CardTitle>
            <Link href="/appliances" className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">View All →</Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {propAppliances.map((app) => (
              <Link key={app.id} href={`/appliances/${app.id}`} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-colors">
                <div className={`w-2 h-8 rounded-full ${app.status === "good" ? "bg-emerald-400" : app.status === "warning" ? "bg-amber-400" : "bg-red-400"}`} />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{app.name}</p>
                  <p className="text-xs text-gray-500">{app.brand} · {app.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contractors */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Contractors</CardTitle>
            <Link href="/contractors" className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">View All →</Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {propContractors.map((con) => (
              <Link key={con.id} href={`/contractors/${con.id}`} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-colors">
                <div className="w-9 h-9 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-blue-600">{con.company.split(" ").map(w => w[0]).join("").slice(0, 2)}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{con.company}</p>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span>{con.category}</span>
                    {con.preferred && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="w-4 h-4 text-gray-400 flex-shrink-0" />
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm text-gray-700">{value}</p>
      </div>
    </div>
  );
}
