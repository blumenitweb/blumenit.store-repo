import { UserDataProps } from "./../types/reduxTypes";
import { AuthRootStateType } from "../types/reduxTypes";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState: AuthRootStateType = {
  isLoggedIn: false,
  userInfo: null,
};

export const authSlice = createSlice({
  name: "auth",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    // Use the PayloadAction type to declare the contents of `action.payload`
    changeLoginState: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
    changeUserInfoState: (state, action: PayloadAction<UserDataProps>) => {
      state.userInfo = action.payload;
    },
    logoutAction: (state) => {
      state.isLoggedIn = false;
      state.userInfo = null;
    },
  },
});

export const { changeLoginState, changeUserInfoState, logoutAction } =
  authSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const authState = (state: AuthRootStateType) => state.isLoggedIn;

export const userInfoState = (state: AuthRootStateType) => state.userInfo;

export default authSlice.reducer;
