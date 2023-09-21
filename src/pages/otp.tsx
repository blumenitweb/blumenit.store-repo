import React from "react";
 import FlexBox from "../components/FlexBox";
import Otp from "../components/sessions/Otp";

const OtpPage = () => {
  return (
   <>
     <FlexBox
      flexDirection="column"
      minHeight="100vh"
      alignItems="center"
      mt="2rem"
    >
      <Otp />
    </FlexBox>
    </>
  );
};

export default OtpPage;
