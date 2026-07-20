import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface BookingDraft {
  step: number;
  pickupBranchId: string;
  returnBranchId: string;
  pickupDate: string;
  returnDate: string;
  vehicleId: string;
  driverName: string;
  driverEmail: string;
  driverPhone: string;
  licenseNumber: string;
  insurance: string;
  extras: string[];
  paymentMethod: string;
  coupon: string;
}

const initialState: BookingDraft = {
  step: 1,
  pickupBranchId: "",
  returnBranchId: "",
  pickupDate: "",
  returnDate: "",
  vehicleId: "",
  driverName: "",
  driverEmail: "",
  driverPhone: "",
  licenseNumber: "",
  insurance: "Standard",
  extras: [],
  paymentMethod: "card",
  coupon: "",
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setStep(state, action: PayloadAction<number>) {
      state.step = action.payload;
    },
    updateDraft(state, action: PayloadAction<Partial<BookingDraft>>) {
      Object.assign(state, action.payload);
    },
    toggleExtra(state, action: PayloadAction<string>) {
      const exists = state.extras.includes(action.payload);
      state.extras = exists
        ? state.extras.filter((e) => e !== action.payload)
        : [...state.extras, action.payload];
    },
    resetBooking() {
      return initialState;
    },
  },
});

export const { setStep, updateDraft, toggleExtra, resetBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
