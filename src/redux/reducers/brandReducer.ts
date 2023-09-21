import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

const initialState = {
  productByBrand: null,
  sortByPrice: null,
  sortBy: null,
};

export const BrandSlice = createSlice({
  name: "Brand",
  initialState,
  reducers: {
    storeBrandProductList: (state, action: PayloadAction<any>) => {
      state.productByBrand = action.payload;
    },
    setSortByPrice: (state, action: PayloadAction<any>) => {
        return {
            ...state,
            sortByPrice: action.payload,
            
        }
    },
    setSortBy: (state, action: PayloadAction<any>) => {
        return {
            ...state,
            sortBy: action.payload,

        }
    },
    },
});


export const { storeBrandProductList, setSortByPrice, setSortBy } = BrandSlice.actions;

export const selectBrandProductList = (state: RootState) => state.brand.productByBrand;
export const selectSortByPrice = (state: RootState) => state.brand.sortByPrice;
export const selectSortBy = (state: RootState) => state.brand.sortBy;

export default BrandSlice.reducer;

