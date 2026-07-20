import { useQuery } from "@tanstack/react-query";
import { fetchBookings, fetchBranches, fetchVehicle, fetchVehicles, api } from "./api";
import type { BlogPost, Invoice, MaintenanceRecord, NotificationItem } from "@/types";

export function useVehicles() {
  return useQuery({ queryKey: ["vehicles"], queryFn: fetchVehicles });
}

export function useVehicle(id: string) {
  return useQuery({
    queryKey: ["vehicle", id],
    queryFn: () => fetchVehicle(id),
    enabled: !!id,
  });
}

export function useBookings() {
  return useQuery({ queryKey: ["bookings"], queryFn: fetchBookings });
}

export function useBranches() {
  return useQuery({ queryKey: ["branches"], queryFn: fetchBranches });
}

export function useBlog() {
  return useQuery({
    queryKey: ["blog"],
    queryFn: async () => (await api.get<BlogPost[]>("/blog")).data,
  });
}

export function useInvoices() {
  return useQuery({
    queryKey: ["invoices"],
    queryFn: async () => (await api.get<Invoice[]>("/invoices")).data,
  });
}

export function useMaintenance() {
  return useQuery({
    queryKey: ["maintenance"],
    queryFn: async () => (await api.get<MaintenanceRecord[]>("/maintenance")).data,
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => (await api.get<NotificationItem[]>("/notifications")).data,
  });
}
