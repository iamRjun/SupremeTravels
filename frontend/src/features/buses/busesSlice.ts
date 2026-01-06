// src/features/buses/busesSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';

export interface Bus {
  id: number;
  busNumber: string;
  busType: 'AC' | 'Non-AC' | 'Sleeper' | 'Semi-Sleeper';
  totalSeats: number;
  availableSeats: number;
  amenities: string[];
  operatorId: number;
  isActive: boolean;
  departureTime: string;
  arrivalTime: string;
  source: string;
  destination: string;
  fare: number;
}

interface BusState {
  buses: Bus[];
  filteredBuses: Bus[];
  isLoading: boolean;
  error: string | null;
  selectedBus: Bus | null;
  searchParams: {
    from: string;
    to: string;
    date: string;
    passengers: number;
  };
}

const initialState: BusState = {
  buses: [],
  filteredBuses: [],
  isLoading: false,
  error: null,
  selectedBus: null,
  searchParams: {
    from: '',
    to: '',
    date: '',
    passengers: 1,
  },
};

// Mock buses data - replace with API later
const mockBuses: Bus[] = [
  {
    id: 1,
    busNumber: 'BT-101',
    busType: 'AC',
    totalSeats: 40,
    availableSeats: 25,
    amenities: ['WiFi', 'TV', 'Charging Port', 'AC', 'Restroom'],
    operatorId: 1,
    isActive: true,
    departureTime: '08:00 AM',
    arrivalTime: '02:00 PM',
    source: 'Paris',
    destination: 'London',
    fare: 50,
  },
  {
    id: 2,
    busNumber: 'BT-102',
    busType: 'Sleeper',
    totalSeats: 32,
    availableSeats: 15,
    amenities: ['WiFi', 'TV', 'Charging Port', 'Blanket', 'Pillow'],
    operatorId: 1,
    isActive: true,
    departureTime: '10:00 AM',
    arrivalTime: '04:00 PM',
    source: 'Berlin',
    destination: 'Amsterdam',
    fare: 65,
  },
  {
    id: 3,
    busNumber: 'BT-103',
    busType: 'Semi-Sleeper',
    totalSeats: 45,
    availableSeats: 30,
    amenities: ['WiFi', 'Charging Port', 'AC'],
    operatorId: 2,
    isActive: true,
    departureTime: '02:00 PM',
    arrivalTime: '08:00 PM',
    source: 'Rome',
    destination: 'Barcelona',
    fare: 45,
  },
];

export const searchBuses = createAsyncThunk(
  'buses/search',
  async (searchParams: { from: string; to: string; date: string; passengers: number }, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Filter mock buses based on search params
      const filtered = mockBuses.filter(bus => 
        (!searchParams.from || bus.source.toLowerCase().includes(searchParams.from.toLowerCase())) &&
        (!searchParams.to || bus.destination.toLowerCase().includes(searchParams.to.toLowerCase()))
      );
      
      return filtered;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Search failed');
    }
  }
);

const busSlice = createSlice({
  name: 'buses',
  initialState,
  reducers: {
    setSearchParams: (state, action: PayloadAction<BusState['searchParams']>) => {
      state.searchParams = action.payload;
    },
    selectBus: (state, action: PayloadAction<Bus>) => {
      state.selectedBus = action.payload;
    },
    clearSelection: (state) => {
      state.selectedBus = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchBuses.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchBuses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.buses = action.payload;
        state.filteredBuses = action.payload;
      })
      .addCase(searchBuses.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSearchParams, selectBus, clearSelection } = busSlice.actions;
export default busSlice.reducer;