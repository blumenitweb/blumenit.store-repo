import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

const initialState = {
  offerProductList: null,
  sortById: null,
  offerData: null,
};

export const OfferSlice = createSlice({
  name: "Offer",
  initialState,
  reducers: {
    storeOfferProductList: (state, action: PayloadAction<any>) => {
      state.offerProductList = action.payload;
    },
    storeOfferData: (state, action: PayloadAction<any>) => {
      state.offerData = action.payload;
    },

    setSortById: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        sortById: action.payload,
      };
    },
  },
});

export const { storeOfferProductList, storeOfferData, setSortById } = OfferSlice.actions;

export const selectOfferProductList = (state: RootState) =>state.offer.offerProductList;

export default OfferSlice.reducer;
