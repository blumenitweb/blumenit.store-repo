import SetPassword from "@component/sessions/SetPassword";
import React from "react";
// import { ToastContainer } from "react-toastify";
import FlexBox from "../components/FlexBox";
// import Otp from "../components/sessions/Otp";

const OtpPage = () => {
  return (
    <>
    {/* <ToastContainer containerId="aq" draggable={false} /> */}
    <FlexBox
      flexDirection="column"
      minHeight="100vh"
      alignItems="center"
      mt="2rem"
    >
      <SetPassword/>
    </FlexBox>
    </>
  );
};

export default OtpPage;
