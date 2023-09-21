import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React from "react";
import FlexBox from "../components/FlexBox";
import Login from "../components/sessions/Login";

const LoginPage = () => {
  return (
    <>
    {/* <ToastContainer containerId="login" draggable={false} /> */}
    <FlexBox
      flexDirection="column"
      minHeight="100vh"
      alignItems="center"
      justifyContent="center"
    >
      <Login />
    </FlexBox>
    </>
  );
};

LoginPage.layout = CheckoutNavLayout;

export default LoginPage;
