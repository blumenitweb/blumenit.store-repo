import React from "react";

import { Typography } from "@mui/material";
import NavbarLayout from "@component/layout/NavbarLayout";
import InformationItem from "@component/footer-policy/InformationItem";
  
const InformationItems = () => {


      
  
  
  return (
    <Typography>
        <InformationItem/>       
    </Typography>
  );
};

InformationItems.layout = NavbarLayout;

export default InformationItems;
