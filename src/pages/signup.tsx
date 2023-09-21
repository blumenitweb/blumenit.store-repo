import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React from "react";
// import { ToastContainer } from "react-toastify";
import FlexBox from "../components/FlexBox";
import Signup from "../components/sessions/Signup";

const SignUpPage = () => {
  localStorage.setItem("shouldExclude", "true");
  return (
    <>
      {/* <ToastContainer containerId="cuponmessage" draggable={false} /> */}
      <FlexBox
        flexDirection="column"
        minHeight="100vh"
        alignItems="center"
        justifyContent="center"
      >
        <Signup />
      </FlexBox>
    </>
  );
};

SignUpPage.layout = CheckoutNavLayout;

export default SignUpPage;
