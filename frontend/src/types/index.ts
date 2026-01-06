// src/types/index.ts
export interface User {
  id: number;
  email: string;
  name: string;
  role: 'passenger' | 'operator' | 'admin';
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Bus {
  id: number;
  busNumber: string;
  busType: 'AC' | 'Non-AC' | 'Sleeper' | 'Semi-Sleeper';
  totalSeats: number;
  amenities: string[];
  operatorId: number;
  isActive: boolean;
}

export interface Route {
  id: number;
  source: string;
  destination: string;
  distance: number;
  estimatedTime: string;
}

export interface Trip {
  id: number;
  busId: number;
  routeId: number;
  departureTime: Date;
  arrivalTime: Date;
  fare: number;
  availableSeats: number;
}

export interface Booking {
  id: number;
  passengerId: number;
  tripId: number;
  seats: number[];
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'pending';
  paymentMethod: 'online' | 'cash';
  bookingDate: Date;
}