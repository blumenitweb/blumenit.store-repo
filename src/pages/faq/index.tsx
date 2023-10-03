import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import FaqItem from "../../components/faq/FaqItem";
import { SemiSpan } from "@component/Typography";
   
const Faq = () => {

 

 

 
  
  return (
    <Typography>
        <Typography mb={2} color="#00000" fontFamily="Montserrat" fontWeight="bold" fontSize={30}>FAQ <SemiSpan color="#00000"  fontSize={25}>(Frequently Asked Questions)</SemiSpan></Typography>
        <FaqItem/>
           
    </Typography>
  );
};

Faq.layout = NavbarLayout;

export default Faq;
