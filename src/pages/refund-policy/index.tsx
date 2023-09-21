import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import RefundPolicy from "@component/footer-policy/RefundPolicy";
  const Refund = () => {
 
  
  return (
    <Typography>
       <RefundPolicy />
    </Typography>
  );
};

Refund.layout = NavbarLayout;

export default Refund;
