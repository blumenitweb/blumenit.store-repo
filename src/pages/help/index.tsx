import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import Help from "@component/footer-policy/CustomerService";
   const Refund = () => {
 
  
  return (
    <Typography>
       <Help />
    </Typography>
  );
};

Refund.layout = NavbarLayout;

export default Refund;