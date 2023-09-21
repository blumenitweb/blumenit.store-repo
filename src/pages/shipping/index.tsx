import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import Shipping from "@component/footer-policy/Shipping";
   const Shipp = () => {
 
  
  return (
    <Typography>
       <Shipping />
    </Typography>
  );
};

Shipp.layout = NavbarLayout;

export default Shipp;
