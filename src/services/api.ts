import axios from "axios";
import {
  auditLogs,
  blogPosts,
  bookings,
  branches,
  campaigns,
  invoices,
  maintenance,
  notifications,
  reviews,
  tickets,
  vehicles,
} from "@/data/mock";

export const api = axios.create({
  baseURL: "/api",
  timeout: 8000,
});

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

const mockDb: Record<string, unknown> = {
  "/vehicles": vehicles,
  "/branches": branches,
  "/bookings": bookings,
  "/reviews": reviews,
  "/blog": blogPosts,
  "/invoices": invoices,
  "/maintenance": maintenance,
  "/notifications": notifications,
  "/campaigns": campaigns,
  "/audit-logs": auditLogs,
  "/tickets": tickets,
};

api.interceptors.request.use(async (config) => {
  await delay();
  const url = config.url || "";
  const path = url.split("?")[0];

  if (config.method === "get" || !config.method) {
    if (path.startsWith("/vehicles/") && path !== "/vehicles") {
      const id = path.split("/")[2];
      const vehicle = vehicles.find((v) => v.id === id);
      config.adapter = async () => ({
        data: vehicle,
        status: vehicle ? 200 : 404,
        statusText: vehicle ? "OK" : "Not Found",
        headers: {},
        config,
      });
      return config;
    }
    if (path.startsWith("/blog/") && path !== "/blog") {
      const slug = path.split("/")[2];
      const post = blogPosts.find((p) => p.slug === slug || p.id === slug);
      config.adapter = async () => ({
        data: post,
        status: post ? 200 : 404,
        statusText: post ? "OK" : "Not Found",
        headers: {},
        config,
      });
      return config;
    }
    if (mockDb[path]) {
      config.adapter = async () => ({
        data: mockDb[path],
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      });
    }
  }

  if (config.method === "post" || config.method === "put" || config.method === "patch") {
    config.adapter = async () => ({
      data: { success: true, ...(typeof config.data === "object" ? config.data : { body: config.data }) },
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    });
  }

  return config;
});

export async function fetchVehicles() {
  const { data } = await api.get<typeof vehicles>("/vehicles");
  return data;
}

export async function fetchVehicle(id: string) {
  const { data } = await api.get(`/vehicles/${id}`);
  return data;
}

export async function fetchBookings() {
  const { data } = await api.get<typeof bookings>("/bookings");
  return data;
}

export async function fetchBranches() {
  const { data } = await api.get<typeof branches>("/branches");
  return data;
}
