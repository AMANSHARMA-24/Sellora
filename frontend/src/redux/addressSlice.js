import { createSlice } from "@reduxjs/toolkit";

const addressSlice = createSlice({
  name: "address",
  initialState: {
    allAddress: [],
    selectedAddress: null,
  },
  reducers: {
    addAddress: (state, action) => {
      state.allAddress.push(action.payload);
    },
    setAllAddress: (state, action) => {
      state.allAddress = action.payload;
    },
    selectAddress: (state, action) => {
      state.selectedAddress = action.payload;
    },
    deleteAddress: (state, action) => {
      state.allAddress = state.allAddress.filter(
        (addr) => addr._id !== action.payload
      );
      if (state.selectedAddress?._id === action.payload) {
        state.selectedAddress = null;
      }
    },
  },
});

export const {
  addAddress,
  setAllAddress,
  selectAddress,
  deleteAddress,
} = addressSlice.actions;

export default addressSlice.reducer;