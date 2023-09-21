import React, { useEffect } from "react";
import LoginForm from "../components/checkout/LoginForm";
import Grid from "../components/grid/Grid";
import CheckoutNavLayout from "../components/layout/CheckoutNavLayout";
import CheckoutSummary from "@component/checkout/CheckoutSummary";
import { useAppSelector } from "@redux/hooks";

const CheckoutProcess = () => {
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn || false);
  useEffect(() => {
    if (isLoggedIn) {
      window.location.href = "/checkout";
    }
  }, [isLoggedIn]);
  
  return (
    <Grid container flexWrap="wrap-reverse" spacing={6}>
      <Grid item lg={8} md={8} xs={12}>
        <LoginForm />
      </Grid>
      <Grid item lg={4} md={4} xs={12}>
        <CheckoutSummary />
      </Grid>
    </Grid>
  );
};

CheckoutProcess.layout = CheckoutNavLayout;

export default CheckoutProcess;
