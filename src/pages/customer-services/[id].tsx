import React from "react";

import { Typography } from "@mui/material";
import NavbarLayout from "@component/layout/NavbarLayout";
 import CustomerService from "@component/footer-policy/CustomerService";
  
const CustomerServiceItems = () => {


      
  
  
  return (
    <Typography>
        <CustomerService/>       
    </Typography>
  );
};

CustomerServiceItems.layout = NavbarLayout;

export default CustomerServiceItems;
