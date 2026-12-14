// The legacy mock services below remain available to the prototype's advanced demo widgets.
import { bookings as seedBookings, vehicles as seedVehicles } from "@/data/mockData";
import type { Booking, Vehicle } from "@/types";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api";

let vehicles: Vehicle[] = [...seedVehicles];
let bookings: Booking[] = [...seedBookings];

export const vehicleService = {
  getAll: (): Vehicle[] => vehicles,
  getById: (id: string): Vehicle | undefined => vehicles.find((v) => v.id === id),
  save: (v: Vehicle): void => {
    vehicles = vehicles.some((x) => x.id === v.id) ? vehicles.map((x) => (x.id === v.id ? v : x)) : [...vehicles, v];
  },
  remove: (id: string): void => {
    vehicles = vehicles.filter((v) => v.id !== id);
  },
};
const categoryToApi: Record<Vehicle["category"], string> = {
  Car: "CAR",
  Bike: "BIKE",
  SUV: "SUV",
  "Tempo Traveller": "TEMPO_TRAVELLER",
  "Mini Bus": "MINI_BUS",
  Travels: "TRAVELS",
};

class ApiRequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export const bookingService = {
  getAll: (): Booking[] => bookings,
  getById: (id: string): Booking | undefined => bookings.find((b) => b.id === id),
  create: (b: Omit<Booking, "id" | "status">): Booking => {
    const booking: Booking = { ...b, id: "B" + (1000 + bookings.length + 1), status: "Confirmed" };
    bookings = [...bookings, booking];
    return booking;
  },
  setStatus: (id: string, status: Booking["status"]): void => {
    bookings = bookings.map((b) => (b.id === id ? { ...b, status } : b));
  },
};

export const authService = {
  login: (email: string) => ({ ok: true, message: `Simulated login for ${email}. No real authentication.` }),
  register: (name: string) => ({ ok: true, message: `Simulated registration for ${name}. No account was created.` }),
};

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface ApiVehicle {
  id: number;
  name: string;
  category: string;
  pricePerDay: number;
  seats: number;
  fuel: string;
  transmission: string;
  available: boolean;
  imageUrl?: string | null;
}

interface ApiBooking {
  id: number;
  vehicleId: number;
  vehicleName: string;
  vehicleCategory: string;
  customer: string;
  pickupDate: string;
  returnDate: string;
  totalPrice: number;
  status: string;
  pickupLocation?: string | null;
  dropLocation?: string | null;
}

export interface VehiclePayload {
  id?: string;
  name: string;
  category: Vehicle["category"];
  pricePerDay: number;
  seats: number;
  fuel: string;
  transmission: string;
  available: boolean;
  imageUrl?: string;
}

const categoryFromApi: Record<string, Vehicle["category"]> = {
  CAR: "Car",
  BIKE: "Bike",
  SUV: "SUV",
  TEMPO_TRAVELLER: "Tempo Traveller",
  MINI_BUS: "Mini Bus",
  TRAVELS: "Travels",
};

function mapVehicle(vehicle: ApiVehicle): Vehicle {
  return {
    id: String(vehicle.id),
    name: vehicle.name,
    category: categoryFromApi[vehicle.category] ?? "Car",
    pricePerDay: Number(vehicle.pricePerDay),
    seats: vehicle.seats,
    fuel: vehicle.fuel,
    transmission: vehicle.transmission,
    available: vehicle.available,
    imageUrl: vehicle.imageUrl ?? undefined,
  };
}

function mapBooking(booking: ApiBooking): Booking {
  const status = booking.status.toLowerCase();
  return {
    id: String(booking.id),
    vehicleId: String(booking.vehicleId),
    customer: booking.customer,
    pickupDate: booking.pickupDate,
    returnDate: booking.returnDate,
    totalPrice: Number(booking.totalPrice),
    status: status === "pending" ? "Pending" : status === "cancelled" ? "Cancelled" : status === "completed" ? "Completed" : "Confirmed",
    pickupBranchName: booking.pickupLocation ?? undefined,
    dropBranchName: booking.dropLocation ?? undefined,
  };
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
    });
  } catch {
    throw new Error(`Could not connect to DriveEase API at ${API_BASE_URL}. Start the Spring Boot backend and try again.`);
  }

  const body = await response.text();
  const data = body ? JSON.parse(body) as { detail?: string; message?: string } : undefined;
  if (!response.ok) {
    throw new ApiRequestError(data?.detail ?? data?.message ?? `DriveEase API returned HTTP ${response.status}`, response.status);
  }
  return data as T;
}

export async function fetchVehicles(): Promise<Vehicle[]> {
  const result = await request<ApiVehicle[]>("/vehicles");
  vehicles = result.map(mapVehicle);
  return vehicles;
}

export async function fetchVehicle(id: string): Promise<Vehicle | undefined> {
  try {
    const result = await request<ApiVehicle>(`/vehicles/${encodeURIComponent(id)}`);
    const vehicle = mapVehicle(result);
    vehicles = vehicles.some((item) => item.id === vehicle.id)
      ? vehicles.map((item) => item.id === vehicle.id ? vehicle : item)
      : [...vehicles, vehicle];
    return vehicle;
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) return undefined;
    throw error;
  }
}

export async function createApiBooking(input: {
  vehicleId: string;
  customerId: string;
  pickupDate: string;
  returnDate: string;
  totalPrice: number;
  pickupLocation?: string;
  dropLocation?: string;
}): Promise<Booking> {
  const result = await request<ApiBooking>("/bookings", {
    method: "POST",
    body: JSON.stringify({
      vehicleId: Number(input.vehicleId),
      customerId: Number(input.customerId),
      pickupDate: input.pickupDate,
      returnDate: input.returnDate,
      totalPrice: input.totalPrice,
      pickupLocation: input.pickupLocation,
      dropLocation: input.dropLocation,
    }),
  });
  const booking = mapBooking(result);
  bookings = [...bookings, booking];
  return booking;
}

export async function fetchApiBooking(id: string): Promise<Booking | undefined> {
  try {
    const result = await request<ApiBooking>(`/bookings/${encodeURIComponent(id)}`);
    return mapBooking(result);
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) return undefined;
    throw error;
  }
}

export async function fetchCustomerBookings(customerId: string): Promise<Booking[]> {
  const result = await request<ApiBooking[]>(`/bookings?customerId=${encodeURIComponent(customerId)}`);
  return result.map(mapBooking);
}

export async function fetchApiBookings(): Promise<Booking[]> {
  return (await request<ApiBooking[]>("/bookings")).map(mapBooking);
}

export async function saveApiVehicle(vehicle: VehiclePayload): Promise<Vehicle> {
  const id = vehicle.id;
  const isUpdate = Boolean(id);
  const category = categoryToApi[vehicle.category];
  const body = {
    name: vehicle.name,
    category,
    pricePerDay: vehicle.pricePerDay,
    seats: vehicle.seats,
    fuel: vehicle.fuel,
    transmission: vehicle.transmission,
    available: vehicle.available,
    imageUrl: vehicle.imageUrl,
  };
  const result = await request<ApiVehicle>(id ? `/vehicles/${encodeURIComponent(id)}` : "/vehicles", {
    method: isUpdate ? "PUT" : "POST",
    body: JSON.stringify(body),
  });
  const saved = mapVehicle(result);
  vehicles = vehicles.some((item) => item.id === saved.id)
    ? vehicles.map((item) => item.id === saved.id ? saved : item)
    : [...vehicles, saved];
  return saved;
}

export async function deleteApiVehicle(id: string): Promise<void> {
  await request<void>(`/vehicles/${encodeURIComponent(id)}`, { method: "DELETE" });
  vehicles = vehicles.filter((vehicle) => vehicle.id !== id);
}

export async function updateApiBookingStatus(id: string, status: Booking["status"]): Promise<Booking> {
  const apiStatus = status.toUpperCase();
  const result = await request<ApiBooking>(
    `/bookings/${encodeURIComponent(id)}/status?status=${encodeURIComponent(apiStatus)}`,
    { method: "PUT" },
  );
  return mapBooking(result);
}

export async function loginApi(email: string, password: string): Promise<ApiUser> {
  const result = await request<{ user: { id: number; name: string; email: string; role: string } }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return { ...result.user, id: String(result.user.id) };
}

export async function registerApi(name: string, email: string, password: string): Promise<ApiUser> {
  const result = await request<{ user: { id: number; name: string; email: string; role: string } }>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
  return { ...result.user, id: String(result.user.id) };
}

export function getCurrentApiUser(): ApiUser | undefined {
  if (typeof window === "undefined") return undefined;
  const stored = localStorage.getItem("driveease.user");
  if (!stored) return undefined;
  try {
    return JSON.parse(stored) as ApiUser;
  } catch {
    localStorage.removeItem("driveease.user");
    return undefined;
  }
}

export function rentalDays(pickup: string, ret: string): number {
  const d = (new Date(ret).getTime() - new Date(pickup).getTime()) / 86400000;
  return Math.round(d);
}

export function validateDates(pickup: string, ret: string): string | null {
  if (!pickup || !ret) return "Please select pickup and return dates.";
  const today = new Date().toISOString().slice(0, 10);
  if (pickup < today) return "Pickup date cannot be in the past.";
  if (ret <= pickup) return "Return date must be after pickup date.";
  return null;
}
