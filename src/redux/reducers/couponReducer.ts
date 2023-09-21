import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

export const couponInitialState = {
    coupon: {}
  };

export const couponSlice = createSlice({
    name: "coupon",
    initialState: couponInitialState,
    reducers: {
        addCoupon: (state, action: PayloadAction<any>) => {
            state.coupon = action.payload;
        },
        clearCoupon: (state) => {
            state.coupon = {};
        }

    }
});

export const { addCoupon, clearCoupon } = couponSlice.actions;

export const selectCoupon = (state: RootState) => state.coupon.coupon;

export default couponSlice.reducer;

