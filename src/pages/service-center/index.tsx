import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import ServicesCenter from "@component/footer-policy/ServicesCenter";
 const ServiceCenter = () => {
 
  
  return (
    <Typography>
       <ServicesCenter />
    </Typography>
  );
};

ServiceCenter.layout = NavbarLayout;

export default ServiceCenter;
