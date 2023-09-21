import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import { BrandProps, SingleProductProps } from "@redux/types/apiProps";

export const stateInitial: {
  selected: number;
  popularProducts: SingleProductProps[];
  selectedGaming: number;
  gamingPopularProducts: SingleProductProps[];
  brands: BrandProps[];
  compares: SingleProductProps[];
  homeInfo: any;
  faqItems: any;
} = {
  selected: 0,
  popularProducts: [],
  selectedGaming: 0,
  gamingPopularProducts: [],
  brands: [],
  compares: [],
  homeInfo: [],
  faqItems: [],

};

export const homeDataSlice = createSlice({
  name: "homeData",
  initialState: stateInitial,
  reducers: {
    changePopularProducts: (state, action: PayloadAction<any>) => {
      state.selected = action.payload;
    },
    changeGamingPopularProducts: (state, action: PayloadAction<any>) => {
      state.selectedGaming = action.payload;
    },
    storePopularProducts: (state, action: PayloadAction<any>) => {
      return { ...state, popularProducts: action.payload };
    },
    storeGamingPopularProducts: (state, action: PayloadAction<any>) => {
      return { ...state, gamingPopularProducts: action.payload };
    },
    setBrands: (state, action: PayloadAction<any>) => {
      return { ...state, brands: action.payload };
    },
    setCompares: (state, action: PayloadAction<any>) => {
      return { ...state, compares: action.payload };
    },
    setCategories: (state, action: PayloadAction<any>) => {
      return { ...state, compares: action.payload };
    },
    setHomeInfo: (state, action: PayloadAction<any>) => {
      return { ...state, homeInfo: action.payload };
    },
    setFaqItems: (state, action: PayloadAction<any>) => {
      return { ...state, faqItems: action.payload };
    }
  },
});

export const { changePopularProducts, changeGamingPopularProducts, storePopularProducts, storeGamingPopularProducts, setBrands, setCompares, setHomeInfo,setFaqItems } =
  homeDataSlice.actions;

export const getselectedPopularProduct = (state: RootState) =>
  state.homeData.selected;
export const getHomeData = (state: RootState) => state.homeData;
export default homeDataSlice.reducer;
