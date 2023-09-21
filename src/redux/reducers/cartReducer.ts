// const CHANGE_CART_AMOUNT = "CHANGE_CART_AMOUNT";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

// import { MdElectricalServices } from "react-icons/md";

export const cartInitialState = {
  cartList: [],
};

// export type CartItem = {
//   id: string | number;
//   name: string;
//   qty: number;
//   price: number;
//   imgUrl?: string;
// };

export const cartSlice = createSlice({
  name: "cart",
  initialState: cartInitialState,
  reducers: {
    changeCartAmount: (state, action: PayloadAction<any>) => {
      let cartList = state.cartList;
      let cartItem = action.payload;
      let exist = cartList.findIndex((item) => item.id === cartItem.id);

      if (exist !== -1) {
        if (cartItem.qty == 0) {
          cartList.splice(exist, 1);
        } else {
          const sign = Math.sign(cartItem.qty);
          if (sign === 1) {
            cartList[exist].qty = cartList[exist].qty + cartItem.qty;
          } else {
            cartList[exist].qty = cartList[exist].qty - 1;
          }
        }
      } else {
        return {
          cartList: [...cartList, cartItem],
        };
      }
    },
    updateCartQty: (state, action: PayloadAction<any>) => {
      let cartList = state.cartList;
      let cartItem = action.payload;
      let exist = cartList.find((item) => item.id === cartItem.id);
      if (exist) {
        state.cartList = cartList.map((item) => {
          if (item.id === cartItem.id) {
            return { ...item, qty: cartItem.qty };
          } else {
            return item;
          }
        });
      }
    },

    addFromPcBuilder: (state, action: PayloadAction<any>) => {
      state.cartList = action.payload;
    },
    clearCart: (state) => {
      state.cartList = [];
    },
  },
});

export const { changeCartAmount, updateCartQty, addFromPcBuilder, clearCart } =
  cartSlice.actions;

export const selectCart = (state: RootState) => state.cart.cartList;

export default cartSlice.reducer;
