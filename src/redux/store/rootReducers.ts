import { authSlice } from "./../reducers/authReducer";
import { combineReducers } from "@reduxjs/toolkit";
import { cartSlice } from "./../reducers/cartReducer";
import { compareSlice, wishlistSlice } from "./../reducers/productReducer";
import { categorySlice } from "./../reducers/categoryReducer";
import { couponSlice } from "./../reducers/couponReducer";
import { pcBuilderSlice } from "./../reducers/pcBuilderReducer";
import { homeDataSlice } from "./../reducers/homeReducer";
import { fileredProductsSlice } from "./../reducers/filteredProducts";
import { orderSlice } from "./../reducers/orderReducer";
import { BrandSlice } from "./../reducers/brandReducer";
import { OfferSlice } from "./../reducers/offerReducer";
import { VendorSlice } from "./../reducers/vendorListReducers";

export const rootReducer = combineReducers({
  auth: authSlice.reducer,
  cart: cartSlice.reducer,
  compare: compareSlice.reducer,
  wishlist: wishlistSlice.reducer,
  category: categorySlice.reducer,
  coupon: couponSlice.reducer,
  pcBuilder: pcBuilderSlice.reducer,
  homeData: homeDataSlice.reducer,
  filteredProducts: fileredProductsSlice.reducer,
  order: orderSlice.reducer,
  brand: BrandSlice.reducer,
  offer: OfferSlice.reducer,
  Vendor: VendorSlice.reducer,
});
export type RootState = ReturnType<typeof rootReducer>;
