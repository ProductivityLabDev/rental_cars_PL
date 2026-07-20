import type { UserRole } from "@/types";

export const ROLE_HOME: Record<UserRole, string> = {
  customer: "/customer",
  rental_agent: "/agent",
  fleet_manager: "/fleet-portal",
  admin: "/admin",
  super_admin: "/super-admin",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  customer: "Customer",
  rental_agent: "Rental Agent",
  fleet_manager: "Fleet Manager",
  admin: "Admin",
  super_admin: "Super Admin",
};

export function isUserRole(value: string): value is UserRole {
  return value in ROLE_HOME;
}
