import React from "react";

import { Typography } from "@mui/material";
import NavbarLayout from "@component/layout/NavbarLayout";
import InformationItem from "@component/footer-policy/InformationItem";
import { useRouter } from "next/router";

const InformationItems = () => {
  const router = useRouter();
  const { query } = router;
  return (
    <Typography>
      <InformationItem id={query.id ? query.id.toString() : 2} />
    </Typography>
  );
};

InformationItems.layout = NavbarLayout;

export default InformationItems;
