import { appliances, properties, getContractor } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Cpu, Calendar, DollarSign, Shield, Wrench, User, FileText, AlertTriangle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ApplianceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const appliance = appliances.find((a) => a.id === id);
  if (!appliance) notFound();

  const property = properties.find((p) => p.id === appliance.propertyId);
  const contractor = appliance.linkedContractorId ? getContractor(appliance.linkedContractorId) : null;
  const warrantyActive = new Date(appliance.warrantyExpiry) > new Date("2026-04-15");
  const ageYears = Math.floor((new Date("2026-04-15").getTime() - new Date(appliance.purchaseDate).getTime()) / (1000 * 60 * 60 * 24 * 365));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/appliances" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back to Appliances
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{appliance.name}</h1>
          <p className="text-sm text-gray-500 mt-1">{appliance.brand} · {property?.name} · {appliance.location}</p>
        </div>
        <Badge className={`${appliance.status === "good" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
          {appliance.status === "good" ? "Good" : "Needs Attention"}
        </Badge>
      </div>

      <div className="grid sm:grid-cols-4 gap-4">
        <Card><CardContent className="p-4 text-center">
          <Calendar className="w-5 h-5 text-gray-400 mx-auto" />
          <p className="text-lg font-bold text-gray-900 mt-1">{ageYears} yrs</p>
          <p className="text-xs text-gray-500">Age</p>
        </CardContent></Card>
        <Card><CardContent className="p-4 text-center">
          <DollarSign className="w-5 h-5 text-gray-400 mx-auto" />
          <p className="text-lg font-bold text-gray-900 mt-1">${appliance.purchasePrice.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Purchase Price</p>
        </CardContent></Card>
        <Card><CardContent className="p-4 text-center">
          {warrantyActive ? <Shield className="w-5 h-5 text-emerald-500 mx-auto" /> : <AlertTriangle className="w-5 h-5 text-red-400 mx-auto" />}
          <p className={`text-lg font-bold mt-1 ${warrantyActive ? "text-emerald-600" : "text-red-500"}`}>
            {warrantyActive ? "Active" : "Expired"}
          </p>
          <p className="text-xs text-gray-500">Warranty</p>
        </CardContent></Card>
        <Card><CardContent className="p-4 text-center">
          <Wrench className="w-5 h-5 text-gray-400 mx-auto" />
          <p className="text-lg font-bold text-gray-900 mt-1">{appliance.serviceHistory.length}</p>
          <p className="text-xs text-gray-500">Service Events</p>
        </CardContent></Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Specifications</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Row label="Brand" value={appliance.brand} />
            <Row label="Model Number" value={appliance.modelNumber} mono />
            <Row label="Serial Number" value={appliance.serialNumber} mono />
            <Row label="Category" value={appliance.category} />
            <Row label="Location" value={appliance.location} />
            <Row label="Purchase Date" value={new Date(appliance.purchaseDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} />
            <Row label="Warranty Expires" value={new Date(appliance.warrantyExpiry).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} />
            <Row label="Last Serviced" value={new Date(appliance.lastServiced).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} />
            {appliance.notes && <Row label="Notes" value={appliance.notes} />}
          </CardContent>
        </Card>

        {contractor && (
          <Card>
            <CardHeader><CardTitle className="text-sm">Preferred Contractor</CardTitle></CardHeader>
            <CardContent>
              <Link href={`/contractors/${contractor.id}`} className="block p-3 rounded-lg border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-colors">
                <p className="text-sm font-semibold text-gray-900">{contractor.company}</p>
                <p className="text-xs text-gray-500 mt-0.5">{contractor.contactPerson}</p>
                <p className="text-xs text-gray-500">{contractor.phone}</p>
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded-full ${i < contractor.rating ? "bg-amber-400" : "bg-gray-200"}`} />
                  ))}
                </div>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Service History */}
      <Card>
        <CardHeader><CardTitle className="text-base">Service History</CardTitle></CardHeader>
        <CardContent>
          {appliance.serviceHistory.length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">No service history recorded yet.</p>
          ) : (
            <div className="space-y-4">
              {appliance.serviceHistory.map((event) => (
                <div key={event.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full mt-1" />
                    <div className="w-px flex-1 bg-gray-200" />
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium text-gray-900">{event.description}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                      <span>{new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                      <span>·</span>
                      <span>{event.technician}</span>
                      {event.cost > 0 && (
                        <>
                          <span>·</span>
                          <span className="font-medium text-gray-700">${event.cost}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between items-start py-1 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className={`text-sm text-gray-900 text-right max-w-[60%] ${mono ? "font-mono text-xs" : ""}`}>{value}</span>
    </div>
  );
}
