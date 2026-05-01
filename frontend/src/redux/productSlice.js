import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "product",
  initialState: {
    ProductData: null,
  },
  reducers: {
    setProductData: (state, action) => {
      state.ProductData = action.payload;
    }
  },
});

export const {
  setProductData,
  
} = productSlice.actions;

export default productSlice.reducer;