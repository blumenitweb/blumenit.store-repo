import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import Terms from "@component/footer-policy/InformationItem";

  
const TermsCondition = () => {


  return (
    <Typography>
        <Terms/>       
    </Typography>
  );
};

TermsCondition.layout = NavbarLayout;

export default TermsCondition;
