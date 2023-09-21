import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

const initialState = {
  productByVendor: [],
 vendorProduct:[]

};

export const VendorSlice = createSlice({
  name: "Vendor",
  initialState,
  reducers: {
    storeVendorProductList: (state, action: PayloadAction<any>) => {
      state.productByVendor = action.payload;
    },

    setVendorProduct: (state, action: PayloadAction<any>) => {
        return { ...state, vendorProduct: action.payload };
      },
    
    },
});


export const { storeVendorProductList,setVendorProduct } = VendorSlice.actions;

export const selectVendorProductList = (state: RootState) => state.Vendor.productByVendor;

export default VendorSlice.reducer;

