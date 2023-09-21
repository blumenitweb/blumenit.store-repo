import { SingleProductProps } from "@redux/types/apiProps";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

const initialState: {
  filteredProducts: SingleProductProps[];
  count: number;
  loading: boolean;
} = { filteredProducts: [], count: 0, loading: true };

export const fileredProductsSlice = createSlice({
  name: "filteredProducts",
  initialState,
  reducers: {
    setFilteredProducts: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        filteredProducts: action.payload.results,
        count: action.payload.count,
        loading: action.payload.loading,
      };
    },
  },
});

// export const selectedCatCate = (state: RootState) => state.category.catselected;

export const { setFilteredProducts } = fileredProductsSlice.actions;

export const selectFilteredProducts = (state: RootState) =>
  state.filteredProducts;

export default fileredProductsSlice.reducer;
