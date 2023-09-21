import CheckoutSummary from "@component/checkout/CheckoutSummary";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import Grid from "../components/grid/Grid";
import CheckoutNavLayout from "../components/layout/CheckoutNavLayout";
import PaymentForm from "../components/payment/PaymentForm";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { PaymentMethodprops } from "@redux/types/apiProps";
import { API_BASE_URL } from "./api/hello";
import { useAppSelector } from "@redux/hooks";

const Payment = ({
  // categoriesData,
  // couponData
  paymentData,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const router = useRouter();

  var orderAddress = localStorage.getItem("orderAddress");
  var orderAddressParsed = JSON.parse(orderAddress);

  useEffect(() => {
    if (isLoggedIn === false) {
      router.push("../login");
    }
  }, []);

  return (
    <>
      {/* <ToastContainer containerId="checkout4Toast" draggable={false} /> */}
      <Grid container flexWrap="wrap-reverse" spacing={6}>
        <Grid item lg={8} md={6} xs={12}>
          <PaymentForm data={paymentData} />
        </Grid>
        <Grid item lg={4} md={6} xs={12}>
          <CheckoutSummary lastAddress={orderAddressParsed}/>
        </Grid>
      </Grid>
    </>
  );
};

Payment.layout = CheckoutNavLayout;

export default Payment;

export const getServerSideProps: GetServerSideProps = async () => {
  const resPay = await fetch(`${API_BASE_URL}/payment-types-list/`);
  const paymentData: PaymentMethodprops[] = await resPay.json();

  if (resPay.status !== 200) {
    return {
      notFound: true,
    };
  }

  return {
    props: { paymentData }, // will be passed to the page component as props
  };
};
