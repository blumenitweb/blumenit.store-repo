import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import PaymentMethod from "@component/footer-policy/PaymentMethod";
    const Payment = () => {
 
  
  return (
    <Typography>
       <PaymentMethod />
    </Typography>
  );
};

Payment.layout = NavbarLayout;

export default Payment;
