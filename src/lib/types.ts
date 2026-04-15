// HomeBase Data Types

export interface Property {
  id: string;
  name: string;
  address: string;
  type: "single-family" | "condo" | "townhouse" | "multi-family" | "vacation";
  yearBuilt: number;
  squareFeet: number;
  lotSize: string;
  bedrooms: number;
  bathrooms: number;
  heatingType: string;
  coolingType: string;
  waterSource: string;
  sewerType: string;
  electricalPanel: string;
  insurance: {
    provider: string;
    policyNumber: string;
    premium: number;
    renewalDate: string;
  };
  mortgage: {
    lender: string;
    monthlyPayment: number;
    maturityDate: string;
  };
  purchaseDate: string;
  purchasePrice: number;
  imageUrl?: string;
  notes?: string;
}

export interface Appliance {
  id: string;
  propertyId: string;
  category: string;
  location: string;
  name: string;
  brand: string;
  modelNumber: string;
  serialNumber: string;
  purchaseDate: string;
  purchasePrice: number;
  warrantyExpiry: string;
  lastServiced: string;
  serviceHistory: ServiceEvent[];
  linkedContractorId?: string;
  notes?: string;
  status: "good" | "warning" | "critical";
}

export interface ServiceEvent {
  id: string;
  date: string;
  technician: string;
  description: string;
  cost: number;
}

export interface MaintenanceTask {
  id: string;
  propertyId: string;
  applianceId?: string;
  category: string;
  description: string;
  frequency: string;
  priority: "high" | "medium" | "low";
  diyOrContractor: "diy" | "contractor";
  linkedContractorId?: string;
  estimatedCost: number;
  lastCompleted?: string;
  nextDue: string;
  status: "pending" | "scheduled" | "completed" | "overdue";
  season: "spring" | "summer" | "fall" | "winter" | "any";
  notes?: string;
}

export interface Contractor {
  id: string;
  category: string;
  company: string;
  contactPerson: string;
  phone: string;
  email: string;
  website?: string;
  propertyIds: string[];
  insured: boolean;
  licenseNumber?: string;
  rating: number;
  lastUsed: string;
  averageCost: string;
  preferred: boolean;
  emergencyAvailable: boolean;
  specialties: string;
  serviceHistory: { date: string; description: string; cost: number }[];
}

export interface Expense {
  id: string;
  propertyId: string;
  date: string;
  category: string;
  subCategory: string;
  description: string;
  vendor: string;
  amount: number;
  paymentMethod: string;
  taxDeductible: boolean;
  linkedProjectId?: string;
  linkedApplianceId?: string;
}

export interface Project {
  id: string;
  propertyId: string;
  name: string;
  category: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "idea" | "planning" | "bidding" | "in-progress" | "on-hold" | "complete";
  leadContractorId?: string;
  startDate?: string;
  targetCompletion?: string;
  actualCompletion?: string;
  budget: number;
  spent: number;
  percentComplete: number;
  notes?: string;
}

export interface Reminder {
  id: string;
  propertyId: string;
  category: string;
  description: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  status: "active" | "snoozed" | "completed" | "dismissed";
}

export interface Document {
  id: string;
  propertyId: string;
  category: string;
  name: string;
  fileName: string;
  fileType: "pdf" | "image" | "doc";
  fileSize: string;
  linkedApplianceId?: string;
  linkedProjectId?: string;
  expiryDate?: string;
  dateAdded: string;
  tags: string[];
  notes?: string;
}

export interface Utility {
  id: string;
  propertyId: string;
  serviceType: string;
  provider: string;
  accountNumber: string;
  phone: string;
  website: string;
  monthlyAverage: number;
  autoPay: boolean;
  dueDate: number;
  status: "active" | "paused" | "cancelled";
  notes?: string;
}

export interface OutdoorItem {
  id: string;
  propertyId: string;
  category: string;
  name: string;
  description: string;
  season: "spring" | "summer" | "fall" | "winter" | "year-round";
  lastCompleted?: string;
  nextDue?: string;
  frequency?: string;
  notes?: string;
}

export interface StorageItem {
  id: string;
  propertyId: string;
  location: string;
  name: string;
  description: string;
  quantity: number;
  estimatedValue: number;
  purchaseDate?: string;
  seasonal: boolean;
  seasonReminder?: string;
  notes?: string;
}

export interface EmergencyContact {
  id: string;
  propertyId: string;
  category: string;
  name: string;
  phone: string;
  relationship: string;
  notes?: string;
}

export interface EmergencyInfo {
  id: string;
  propertyId: string;
  type: "shutoff" | "code" | "protocol" | "kit";
  title: string;
  location: string;
  description: string;
  notes?: string;
}

export interface AIMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
