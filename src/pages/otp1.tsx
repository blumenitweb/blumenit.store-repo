import Otp1 from "@component/sessions/Otp1";
import React from "react";
 import FlexBox from "../components/FlexBox";


const Otp1Page = () => {
  return (
    <>
       <FlexBox
        flexDirection="column"
        minHeight="100vh"
        alignItems="center"
        mt="2rem"
      >
        <Otp1 />
      </FlexBox>
    </>
  );
};

export default Otp1Page;
