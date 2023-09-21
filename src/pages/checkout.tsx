import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useAppSelector } from "@redux/hooks";
import CheckoutForm from "../components/checkout/CheckoutForm";
import CheckoutSummary from "../components/checkout/CheckoutSummary";
import Grid from "../components/grid/Grid";
import CheckoutNavLayout from "../components/layout/CheckoutNavLayout";
import { API_BASE_URL } from "./api/hello";

// import { GetServerSideProps, InferGetServerSidePropsType } from "next";
// import { ShippingChargeProps } from "@redux/types/apiProps";

const Checkout = () => {

  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const router = useRouter();
  var [addressList, setAddressList] = useState([]);

  const userInfo = useAppSelector((state:any) => state.auth.userInfo);
  var token = userInfo?.access_token;
  if(!userInfo?.access_token){
    token = userInfo?.data?.access_token;
  }
  
  useEffect (() => {
    if (userInfo && isLoggedIn ) {
      fetch(`${API_BASE_URL}/delivery-address-list/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setAddressList(data);
          
        })
    }else {
      router.push("../login");
    }
  }, [userInfo])
  // first index of addressList
  var lastAddress = addressList[0];
  // var lastAddress = addressList[addressList.length - 1];

  
  return (
    <>
    {/* <ToastContainer containerId="checkout1Toast" draggable={false} /> */}
    <Grid container flexWrap="wrap-reverse" spacing={6}>
      <Grid item lg={8} md={8} xs={12}>
        <CheckoutForm lastAddress={lastAddress} />
      </Grid>
      <Grid item lg={4} md={4} xs={12}>
        <CheckoutSummary lastAddress={lastAddress}/>
      </Grid>
    </Grid>
    </>
  );
};

Checkout.layout = CheckoutNavLayout;

export default Checkout;

// export const getServerSideProps: GetServerSideProps = async () => {
//   const [res] = await Promise.all([fetch(`${API_BASE_URL}/shipping-class-data/`)]);

//   const data: ShippingChargeProps = await res.json();

//   return { props: { data } };
// };
