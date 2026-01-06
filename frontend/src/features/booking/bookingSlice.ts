// src/features/booking/bookingSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { type Bus } from '../buses/busesSlice';

export interface Passenger {
  id?: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  seatNumber: number;
}

export interface Booking {
  id: number;
  userId: number;
  busId: number;
  busDetails: Bus;
  passengers: Passenger[];
  totalAmount: number;
  bookingDate: string;
  travelDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  paymentMethod: 'online' | 'cash';
  paymentStatus: 'paid' | 'pending' | 'failed';
}

interface BookingState {
  bookings: Booking[];
  currentBooking: {
    bus: Bus | null;
    passengers: Passenger[];
    selectedSeats: number[];
    totalAmount: number;
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: BookingState = {
  bookings: [],
  currentBooking: {
    bus: null,
    passengers: [],
    selectedSeats: [],
    totalAmount: 0,
  },
  isLoading: false,
  error: null,
};

export const createBooking = createAsyncThunk(
  'booking/create',
  async (bookingData: {
    bus: Bus;
    passengers: Passenger[];
    selectedSeats: number[];
    paymentMethod: 'online' | 'cash';
  }, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const totalAmount = bookingData.bus.fare * bookingData.passengers.length;
      
      const newBooking: Booking = {
        id: Math.floor(Math.random() * 1000),
        userId: 1, // Mock user ID
        busId: bookingData.bus.id,
        busDetails: bookingData.bus,
        passengers: bookingData.passengers,
        totalAmount,
        bookingDate: new Date().toISOString(),
        travelDate: new Date().toISOString(), // Should come from bus schedule
        status: 'confirmed',
        paymentMethod: bookingData.paymentMethod,
        paymentStatus: bookingData.paymentMethod === 'online' ? 'paid' : 'pending',
      };
      
      return newBooking;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Booking failed');
    }
  }
);

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setCurrentBus: (state, action: PayloadAction<Bus>) => {
      state.currentBooking.bus = action.payload;
    },
    addPassenger: (state, action: PayloadAction<Passenger>) => {
      state.currentBooking.passengers.push(action.payload);
      state.currentBooking.selectedSeats.push(action.payload.seatNumber);
      if (state.currentBooking.bus) {
        state.currentBooking.totalAmount = state.currentBooking.bus.fare * state.currentBooking.passengers.length;
      }
    },
    removePassenger: (state, action: PayloadAction<number>) => {
      state.currentBooking.passengers = state.currentBooking.passengers.filter(
        (_, index) => index !== action.payload
      );
      state.currentBooking.selectedSeats = state.currentBooking.selectedSeats.filter(
        (_, index) => index !== action.payload
      );
      if (state.currentBooking.bus) {
        state.currentBooking.totalAmount = state.currentBooking.bus.fare * state.currentBooking.passengers.length;
      }
    },
    clearCurrentBooking: (state) => {
      state.currentBooking = {
        bus: null,
        passengers: [],
        selectedSeats: [],
        totalAmount: 0,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookings.push(action.payload);
        state.currentBooking = {
          bus: null,
          passengers: [],
          selectedSeats: [],
          totalAmount: 0,
        };
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setCurrentBus, addPassenger, removePassenger, clearCurrentBooking } = bookingSlice.actions;
export default bookingSlice.reducer;