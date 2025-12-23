import React, { useEffect, useState } from "react";
import Grid from "../components/grid/Grid";
import CheckoutNavLayout from "../components/layout/CheckoutNavLayout";
import OrderSummary from "@component/order-detail/OrderSummary";
import OrderCartDetail from "@component/order-detail/OrderCartDetail";
import { useRouter } from "next/router";
import { API_BASE_URL } from "./api/hello";
import { clearCart } from "@redux/reducers/cartReducer";
import { clearCoupon } from "@redux/reducers/couponReducer";
import { toast } from "react-toastify";
// import { useAppSelector } from "@redux/hooks";
import {
  GetServerSideProps,
  InferGetServerSidePropsType
} from "next";
import { useDispatch } from "react-redux";
import { addOrderDetails } from "@redux/reducers/orderReducer";

const OrderDetail = ({
  order_id,
  transaction_token,
  status
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [checkoutDetails1, setCheckoutDetails1] = useState<any>();
  // const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  // var token = userInfo?.access_token;
  // if (!userInfo?.access_token) {
  //   token = userInfo?.data?.access_token;
  // }

  React.useEffect(() => {
    if (status) {
      if (status === "success") {
        toast.success("Order Successful", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      } else if (status === "failed") {
        toast.error("Order Failed", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }
    }
  }, [status]);

  const getCheckoutDetails = async (order_id: number, transaction_token: number) => {
    // const config = {
    //   headers: {
    //     "Content-type": "application/json",
    //     Authorization: `Bearer ${token}`,
    //   },
    // };
    try {
      // const { data } = await axios.get(
      //   `${API_BASE_URL}/api/checkout/${order_id}`,
      //   config
      // );
      const data = await fetch(`${API_BASE_URL}/checkout-details/${order_id}/`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          // Authorization: `Bearer ${token}`,
        },
      });  
      const data1 = await data.json();
    
      if (data1.payment_type == 5) {
        const payment_data = await fetch(`${API_BASE_URL}/online-payment-verification/${order_id}/${transaction_token}`, {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            "Authorization": `Token ${process.env.NEXT_PUBLIC_BEARER_TOKEN}`,
          },
        });  
        const payment_result = await payment_data.json();
        if(payment_result.status == 'success') {
          dispatch(clearCart());
          dispatch(clearCoupon());
          toast("Checkout Successful", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        }
      }
      if(data1.payment_type == 6 ){
        if(sessionStorage.getItem("paymentSuccess") == data1.id  && data1.order_status=="CONFIRMED"){
             toast.success("Order Successful", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        sessionStorage.removeItem("paymentSuccess");
        dispatch(clearCart());
        dispatch(clearCoupon());
      }}

      setCheckoutDetails1(data1);
      dispatch(addOrderDetails(data1))
     
    }
    catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (order_id === undefined) {
      router.push("/");
    }

    if (order_id && transaction_token) {
      getCheckoutDetails(order_id, transaction_token);
    } else if(order_id) {
      getCheckoutDetails(order_id,1);
    }
    else {
      router.push("../login");
    }
  }, []);

  return (
    <Grid container flexWrap="wrap-reverse" spacing={6}>
      <Grid item lg={7} md={6} xs={12}>
        <OrderSummary checkoutDetails1={checkoutDetails1} />
      </Grid>
      <Grid item lg={5} md={6} xs={12}>
        <OrderCartDetail checkoutDetails1={checkoutDetails1} />
      </Grid>
    </Grid>
  );
};

OrderDetail.layout = CheckoutNavLayout;

export default OrderDetail;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const order_id = context.query.orderId || null;
  const status = context.query.status || null;
  const transaction_token = context.query.TransactionToken || null;
  return {
    props: { order_id,transaction_token, status }, // will be passed to the page component as props
  };
};