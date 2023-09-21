import { CategoriesProps } from "./apiProps";

export interface UserLoginProps {
  status: boolean;
  data: UserDataProps;
}

export interface UserDataProps {
  user_id: number;
  email: string;
  name?: string;
  access_token: string;
  refresh_token: string;
}

export interface AuthRootStateType {
  userInfo: UserDataProps | null;
  isLoggedIn: boolean;
}

export interface CategoryRootStateType {
  categoryList: CategoriesProps[] | null;

  catselected: any;
  prices: any[];
  ids: any[];
  sortBy: any;
}

export interface RootAppStateProps {
  AuthReducer: AuthRootStateType;
  // ProductReducer: ProductCartReducerStateProps;
}

export interface userSignupProps {
  status: boolean;
  data: UserDataProps;
}

export interface CartItem {
  warranty_real_price?: any;
  id: number;
  name: string;
  qty: number;
  price: number;
  imgUrl?: string;
  product_warranty?: string;
  total_quantity?: number;
  real_price?: number;
  offer_product?: number;
}

// export interface ProductCartReducerStateProps {
//   product: SingleProductProps | null;
//   // comparelist?: SingleProductProps[] | null;
//   cart: CartItemProps[];
//   wishlist?: SingleProductProps[] | null;
//   recentProducts: SingleProductProps[];
//   compareProducts?: SingleProductProps[] | null;
//   totalPrice: number;
//   usedCoupon: boolean;
//   coupon?: null | CouponItem;
// }
