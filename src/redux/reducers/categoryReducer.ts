import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import { CategoryRootStateType } from "@redux/types/reduxTypes";

const initialState: CategoryRootStateType = {
  categoryList: null,
  catselected: null,
  prices: [0, 100000],
  ids: [],
  sortBy: null,
};

export const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    storeCategoryList: (state, action: PayloadAction<any>) => {
      state.categoryList = action.payload;
    },

    setCatSelected: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        catselected: action.payload,
      };
    },
    setPrices: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        prices: action.payload,
      };
    },
    setIds: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        ids: action.payload,
      };
    },
    setSortBy: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        sortBy: action.payload,
      };
    },
    restoreFiltering: (state) => {
      return {
        ...state,
        // catselected: null,
        prices: [0, 100000],
        ids: [],
      };
    },
    setFilterOption: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
  },
});

// export const selectedCatCate = (state: RootState) => state.category.catselected;

export const {
  storeCategoryList,
  restoreFiltering,
  setCatSelected,
  setPrices,
  setIds,
  setSortBy,
} = categorySlice.actions;

export const selectCategoryItems = (state: RootState) => state.category;

export const selectCategoryList = (state: RootState) =>
  state.category.categoryList;

export default categorySlice.reducer;
