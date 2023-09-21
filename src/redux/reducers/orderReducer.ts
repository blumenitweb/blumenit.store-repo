// const CHANGE_CART_AMOUNT = "CHANGE_CART_AMOUNT";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

// import { MdElectricalServices } from "react-icons/md";

export const orderInitialState = {
    orderDetails: null,
    shippingClass: null,
};

// export type CartItem = {
//   id: string | number;
//   name: string;
//   qty: number;
//   price: number;
//   imgUrl?: string;
// };

export const orderSlice = createSlice({
  name: "order",
  initialState: orderInitialState,
  reducers: {
    addOrderDetails: (state, action: PayloadAction<any>) => {
        state.orderDetails = action.payload;
        },
    setShippingClass: (state, action: PayloadAction<any>) => {
        state.shippingClass = action.payload;
        },

  },
});

export const { addOrderDetails } = orderSlice.actions;

export const selectOrderDetails = (state: RootState) => state.order.orderDetails;

export default orderSlice.reducer;