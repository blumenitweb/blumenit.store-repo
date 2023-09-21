import CartComponent from "../components/cart/CartComponent";
import React, { Fragment } from "react";
import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";

const Cart = () => {

  return (
    <>
    {/* <ToastContainer containerId="checkoutToast" draggable={false} /> */}
    <Fragment>
      <CartComponent />
    </Fragment>
    </>
  );
};

Cart.layout = CheckoutNavLayout;


export default Cart;
