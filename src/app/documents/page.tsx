import { documents, properties, getAppliance } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, File, Image, Upload, Search, FolderOpen, Link2, AlertTriangle, Calendar } from "lucide-react";

const fileIcons: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  pdf: { icon: FileText, color: "text-red-500", bg: "bg-red-50" },
  image: { icon: Image, color: "text-blue-500", bg: "bg-blue-50" },
  doc: { icon: File, color: "text-blue-600", bg: "bg-blue-50" },
};

export default function DocumentsPage() {
  const categories = [...new Set(documents.map((d) => d.category))];
  const expiringSoon = documents.filter((d) => {
    if (!d.expiryDate) return false;
    const days = Math.ceil((new Date(d.expiryDate).getTime() - new Date("2026-04-15").getTime()) / (1000 * 60 * 60 * 24));
    return days > 0 && days <= 180;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document & Manual Vault</h1>
          <p className="text-sm text-gray-500 mt-1">{documents.length} documents across {properties.length} properties</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2">
          <Upload className="w-4 h-4" /> Upload Document
        </button>
      </div>

      {/* Stats & Search */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{documents.length}</p>
            <p className="text-xs text-gray-500 mt-1">Total Documents</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{categories.length}</p>
            <p className="text-xs text-gray-500 mt-1">Categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{documents.filter((d) => d.linkedApplianceId).length}</p>
            <p className="text-xs text-gray-500 mt-1">Linked to Appliances</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className={`text-2xl font-bold ${expiringSoon.length > 0 ? "text-amber-600" : "text-gray-600"}`}>{expiringSoon.length}</p>
            <p className="text-xs text-gray-500 mt-1">Expiring Soon</p>
          </CardContent>
        </Card>
      </div>

      {/* Expiring Documents Warning */}
      {expiringSoon.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium text-amber-800">Documents expiring in the next 6 months</span>
          </div>
          <div className="space-y-1">
            {expiringSoon.map((doc) => {
              const days = Math.ceil((new Date(doc.expiryDate!).getTime() - new Date("2026-04-15").getTime()) / (1000 * 60 * 60 * 24));
              return (
                <div key={doc.id} className="flex items-center justify-between text-sm">
                  <span className="text-amber-700">{doc.name}</span>
                  <span className="text-amber-600 font-medium">{days} days</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* By Category */}
      {categories.map((category) => {
        const catDocs = documents.filter((d) => d.category === category);
        return (
          <div key={category}>
            <div className="flex items-center gap-2 mb-3">
              <FolderOpen className="w-4 h-4 text-gray-400" />
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{category}</h2>
              <span className="text-xs text-gray-300">({catDocs.length})</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {catDocs.map((doc) => {
                const property = properties.find((p) => p.id === doc.propertyId);
                const appliance = doc.linkedApplianceId ? getAppliance(doc.linkedApplianceId) : null;
                const fi = fileIcons[doc.fileType] || fileIcons.pdf;
                const Fi = fi.icon;

                return (
                  <Card key={doc.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${fi.bg}`}>
                          <Fi className={`w-5 h-5 ${fi.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-gray-900 truncate">{doc.name}</h3>
                          <p className="text-xs text-gray-500 mt-0.5">{doc.fileName} · {doc.fileSize}</p>
                          <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-400">
                            <span>{property?.name}</span>
                            {appliance && (
                              <>
                                <span className="text-gray-300">|</span>
                                <span className="flex items-center gap-0.5">
                                  <Link2 className="w-2.5 h-2.5" /> {appliance.name}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                            {doc.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-[10px] py-0">{tag}</Badge>
                            ))}
                            {doc.expiryDate && (
                              <Badge variant="outline" className="text-[10px] py-0 flex items-center gap-0.5">
                                <Calendar className="w-2.5 h-2.5" />
                                Exp: {new Date(doc.expiryDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                              </Badge>
                            )}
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
