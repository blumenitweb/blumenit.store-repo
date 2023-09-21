import { Typography } from "@mui/material";
import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import PrivacyPolicy from "@component/footer-policy/PrivacyPolicy";
   const Privacy = () => {
 
  
  return (
    <Typography>
       <PrivacyPolicy />
    </Typography>
  );
};

Privacy.layout = NavbarLayout;

export default Privacy;
