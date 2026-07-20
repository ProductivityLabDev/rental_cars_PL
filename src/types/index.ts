export type UserRole =
  | "customer"
  | "rental_agent"
  | "fleet_manager"
  | "admin"
  | "super_admin";

export type VehicleCategory =
  | "Economy"
  | "Sedan"
  | "SUV"
  | "Luxury"
  | "Sports"
  | "Electric"
  | "Hybrid"
  | "Van"
  | "Truck"
  | "Convertible";

export type AvailabilityStatus =
  | "available"
  | "reserved"
  | "booked"
  | "maintenance"
  | "out_of_service";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled"
  | "waitlist";

export type VerificationStatus = "pending" | "approved" | "rejected";

export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";

export type MembershipTier = "Silver" | "Gold" | "Premium" | "Corporate";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  membership?: MembershipTier;
}

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: VehicleCategory;
  images: string[];
  pricePerDay: number;
  weeklyPrice: number;
  monthlyPrice: number;
  features: string[];
  specs: {
    fuelType: string;
    transmission: string;
    seats: number;
    mileage: string;
    doors: number;
    luggage: number;
  };
  insuranceIncluded: boolean;
  availability: AvailabilityStatus;
  rating: number;
  reviewCount: number;
  location: string;
  branchId: string;
  vin: string;
  color: string;
  description: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  lat: number;
  lng: number;
  hours: string;
  fleetCount: number;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  vehicleId: string;
  vehicleName: string;
  pickupBranchId: string;
  returnBranchId: string;
  pickupDate: string;
  returnDate: string;
  status: BookingStatus;
  total: number;
  extras: string[];
  insurance: string;
  paymentStatus: PaymentStatus;
}

export interface Review {
  id: string;
  vehicleId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  photos?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  image: string;
  date: string;
}

export interface Invoice {
  id: string;
  bookingId: string;
  customerName: string;
  amount: number;
  tax: number;
  status: PaymentStatus;
  date: string;
}

export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  vehicleName: string;
  type: string;
  status: "scheduled" | "in_progress" | "completed";
  cost: number;
  date: string;
  technician: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: "info" | "success" | "warning" | "danger";
}

export interface Campaign {
  id: string;
  name: string;
  channel: "email" | "sms" | "push";
  status: "draft" | "active" | "completed";
  audience: string;
  sent: number;
  openRate: number;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  entity: string;
  date: string;
  ip: string;
}

export interface Ticket {
  id: string;
  subject: string;
  customer: string;
  status: "open" | "pending" | "resolved";
  priority: "low" | "medium" | "high";
  date: string;
}
