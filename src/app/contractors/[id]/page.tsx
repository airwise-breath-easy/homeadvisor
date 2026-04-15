import { contractors, properties, appliances } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Phone, Mail, Globe, Star, ShieldCheck, Clock, DollarSign, Wrench, Building2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ContractorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contractor = contractors.find((c) => c.id === id);
  if (!contractor) notFound();

  const contractorProperties = properties.filter((p) => contractor.propertyIds.includes(p.id));
  const linkedAppliances = appliances.filter((a) => a.linkedContractorId === contractor.id);
  const totalSpent = contractor.serviceHistory.reduce((sum, s) => sum + s.cost, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/contractors" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back to Contractors
      </Link>

      <div className="flex items-start gap-4">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-lg font-bold text-blue-600">
            {contractor.company.split(" ").map((w) => w[0]).join("").slice(0, 2)}
          </span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">{contractor.company}</h1>
            {contractor.preferred && <Star className="w-5 h-5 text-amber-400 fill-amber-400" />}
          </div>
          <p className="text-sm text-gray-500 mt-0.5">{contractor.category} · {contractor.contactPerson}</p>
          <div className="flex items-center gap-1 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < contractor.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Contact & Badges */}
      <div className="flex flex-wrap gap-3">
        <a href={`tel:${contractor.phone}`} className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          <Phone className="w-4 h-4" /> {contractor.phone}
        </a>
        <a href={`mailto:${contractor.email}`} className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          <Mail className="w-4 h-4" /> {contractor.email}
        </a>
        {contractor.website && (
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium">
            <Globe className="w-4 h-4" /> Website
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {contractor.emergencyAvailable && (
          <Badge variant="outline" className="border-red-200 text-red-600">24/7 Emergency</Badge>
        )}
        {contractor.insured && (
          <Badge variant="outline" className="border-emerald-200 text-emerald-600">
            <ShieldCheck className="w-3 h-3 mr-1" /> Insured
          </Badge>
        )}
        {contractor.licenseNumber && (
          <Badge variant="outline" className="border-blue-200 text-blue-600">License: {contractor.licenseNumber}</Badge>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <DollarSign className="w-5 h-5 text-gray-400 mx-auto" />
            <p className="text-lg font-bold text-gray-900 mt-1">${totalSpent.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Total Spent</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Wrench className="w-5 h-5 text-gray-400 mx-auto" />
            <p className="text-lg font-bold text-gray-900 mt-1">{contractor.serviceHistory.length}</p>
            <p className="text-xs text-gray-500">Jobs Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="w-5 h-5 text-gray-400 mx-auto" />
            <p className="text-lg font-bold text-gray-900 mt-1">
              {new Date(contractor.lastUsed).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
            </p>
            <p className="text-xs text-gray-500">Last Used</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Details */}
        <Card>
          <CardHeader><CardTitle className="text-base">Details</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Average Cost</span>
              <span className="font-medium">{contractor.averageCost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Specialties</span>
              <span className="text-right max-w-[60%]">{contractor.specialties}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-gray-500">Properties</span>
              <div className="flex flex-col items-end gap-1">
                {contractorProperties.map((p) => (
                  <Link key={p.id} href={`/properties/${p.id}`} className="text-emerald-600 hover:text-emerald-700">
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
            {linkedAppliances.length > 0 && (
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Linked Appliances</span>
                <div className="flex flex-col items-end gap-1">
                  {linkedAppliances.map((a) => (
                    <Link key={a.id} href={`/appliances/${a.id}`} className="text-emerald-600 hover:text-emerald-700">
                      {a.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Service History */}
        <Card>
          <CardHeader><CardTitle className="text-base">Service History</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {contractor.serviceHistory.map((event, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 bg-blue-400 rounded-full mt-1" />
                    {i < contractor.serviceHistory.length - 1 && <div className="w-px flex-1 bg-gray-200" />}
                  </div>
                  <div className="pb-2">
                    <p className="text-sm font-medium text-gray-900">{event.description}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                      <span>{new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                      {event.cost > 0 && (
                        <>
                          <span>·</span>
                          <span className="font-medium text-gray-700">${event.cost.toLocaleString()}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
