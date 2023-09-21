import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
// import { MdElectricalServices } from "react-icons/md";

export const compareInitialState = {
  compareList: [],
};

export const wishlistInitialState = {
  wishList: [],
};

export const compareSlice = createSlice({
  name: "compare",
  initialState: compareInitialState,
  reducers: {
    addToCompare: (state, action: PayloadAction<any>) => {
      //
      try {
        let compareList = state.compareList;
        let compareItem = action.payload;
        let exist = compareList.find((item) => item === compareItem);
        if (exist) {
        } else if (compareList.length === 4) {
          compareList.shift();
          compareList.push(compareItem);
        } else if (compareList.length < 4) {
          compareList.push(compareItem);
        } else if (compareList.length > 4) {
          compareList.shift();
          compareList.push(compareItem);
        } else if (compareList.length === 0) {
          compareList.push(compareItem);
        }
        state.compareList = compareList;
        return state;
      } catch (err) {
        return { ...state };
      }
      // return { compareList: [...compareList, compareItem], };
    },
    removeFromCompare: (state, action: PayloadAction<any>) => {
      let compareList = state.compareList;
      let compareItem = action.payload;
      let exist = compareList.find((item) => item === compareItem);
      if (exist) {
        compareList = compareList.filter((item) => item !== compareItem);
        state.compareList = compareList;
        return state;
      }
    },
  },
});

export const { addToCompare, removeFromCompare } = compareSlice.actions;

export const compareState = (state: RootState) => state.compare.compareList;

// export default compareSlice.reducer;

export const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: wishlistInitialState,
  reducers: {
    addToWishlist: (state, action: PayloadAction<any>) => {
      let wishList = state.wishList;
      let wishListItem = action.payload;
      let exist = wishList.find((item) => item.id === wishListItem.id);

      if (wishListItem.qty < 1) {
        state.wishList = wishList.filter((item) => item.id !== wishListItem.id);
      } else if (exist) {
        state.wishList = wishList.map((item) => {
          if (item.id === wishListItem.id) {
            return { ...item, qty: wishListItem.qty };
          } else {
            return item;
          }
        });
      } else {
        return {
          wishList: [...wishList, wishListItem],
        };
      }
    },

    removeFromWishlist: (state, action: PayloadAction<any>) => {
      let wishList = state.wishList;
      let wishListItem = action.payload;
      let exist = wishList.find((item) => item.id === wishListItem.id);
      if (exist) {
        wishList = wishList.filter((item) => item.id !== wishListItem.id);
        state.wishList = wishList;
        return state;
      }
    },
  },
});

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions;

export const wishlistState = (state: RootState) => state.wishlist.wishList;
