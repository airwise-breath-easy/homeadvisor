import { emergencyContacts, emergencyInfo, properties } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, Phone, MapPin, Droplets, Flame, Zap, Lock, Package, FileText, Building2, QrCode, Users, AlertTriangle } from "lucide-react";

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  shutoff: { icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50", label: "Shutoff" },
  code: { icon: Lock, color: "text-purple-600", bg: "bg-purple-50", label: "Security" },
  protocol: { icon: FileText, color: "text-blue-600", bg: "bg-blue-50", label: "Protocol" },
  kit: { icon: Package, color: "text-emerald-600", bg: "bg-emerald-50", label: "Emergency Kit" },
};

const contactCategoryIcons: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  "Emergency Services": { icon: ShieldAlert, color: "text-red-600", bg: "bg-red-50" },
  Neighbors: { icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
  "Property Manager": { icon: Building2, color: "text-emerald-600", bg: "bg-emerald-50" },
};

export default function EmergencyPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Emergency Hub</h1>
            <p className="text-sm text-gray-500 mt-1">Critical contacts, shutoffs, and procedures</p>
          </div>
        </div>
        <button className="border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
          <QrCode className="w-4 h-4" /> Generate QR Card
        </button>
      </div>

      {/* 911 Banner */}
      <div className="bg-red-600 text-white rounded-lg p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Phone className="w-6 h-6" />
          <div>
            <p className="text-lg font-bold">Emergency: Call 911</p>
            <p className="text-sm text-red-100">For life-threatening emergencies, fire, or crime in progress</p>
          </div>
        </div>
        <a href="tel:911" className="bg-white text-red-600 px-6 py-2 rounded-lg text-sm font-bold hover:bg-red-50 transition-colors">
          Call 911
        </a>
      </div>

      {/* By Property */}
      {properties.map((property) => {
        const propContacts = emergencyContacts.filter((c) => c.propertyId === property.id);
        const propInfo = emergencyInfo.filter((i) => i.propertyId === property.id);
        const contactCategories = [...new Set(propContacts.map((c) => c.category))];

        return (
          <div key={property.id} className="space-y-6">
            <div className="flex items-center gap-2 pt-2">
              <Building2 className="w-5 h-5 text-gray-400" />
              <h2 className="text-lg font-bold text-gray-800">{property.name}</h2>
              <span className="text-sm text-gray-400">— {property.address}</span>
            </div>

            {/* Emergency Contacts */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {propContacts.map((contact) => {
                    const ci = contactCategoryIcons[contact.category] || contactCategoryIcons["Emergency Services"];
                    const Ci = ci.icon;

                    return (
                      <div key={contact.id} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-red-200 hover:bg-red-50/30 transition-colors">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${ci.bg}`}>
                          <Ci className={`w-4 h-4 ${ci.color}`} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900">{contact.name}</p>
                          <p className="text-xs text-gray-500">{contact.relationship}</p>
                          <a href={`tel:${contact.phone.split(" / ")[0]}`} className="text-sm font-medium text-red-600 hover:text-red-700 mt-1 block">
                            {contact.phone}
                          </a>
                          {contact.notes && <p className="text-[10px] text-gray-400 mt-1">{contact.notes}</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Utility Shutoffs & Critical Info */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-gray-400" />
                  Shutoffs, Codes & Procedures
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {propInfo.map((info) => {
                    const config = typeConfig[info.type];
                    const Icon = config.icon;

                    return (
                      <div key={info.id} className="flex items-start gap-4 p-4 rounded-lg border border-gray-100">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${config.bg}`}>
                          <Icon className={`w-5 h-5 ${config.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-gray-900">{info.title}</h4>
                            <Badge className={`text-[10px] py-0 ${config.bg} ${config.color}`}>{config.label}</Badge>
                          </div>
                          {info.location !== "N/A" && (
                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3" /> {info.location}
                            </p>
                          )}
                          <p className="text-sm text-gray-700 mt-2">{info.description}</p>
                          {info.notes && (
                            <p className="text-xs text-amber-600 mt-1.5 bg-amber-50 inline-block px-2 py-0.5 rounded">
                              {info.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      })}

      {/* Shareable Card Banner */}
      <Card className="border-emerald-100 bg-emerald-50/50">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-800">Shareable Emergency Card</p>
            <p className="text-xs text-emerald-600 mt-0.5">Generate a printable or digital emergency card for house-sitters, renters, or contractors.</p>
          </div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2">
            <QrCode className="w-4 h-4" /> Create Card
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
