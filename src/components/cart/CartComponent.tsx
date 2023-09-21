import Button from "@component/buttons/Button";
import IconButton from "@component/buttons/IconButton";
import { Card1 } from "@component/Card1";
import Grid from "@component/grid/Grid";
import Icon from "@component/icon/Icon";
import { Styledthead } from "@component/product-cards/ProductCardStyle";
import TextField from "@component/text-field/TextField";
import Typography from "@component/Typography";
import {
  changeCartAmount,
  selectCart,
  updateCartQty,
} from "@redux/reducers/cartReducer";
import Link from "next/link";
import React, { useState } from "react";
import { useAppSelector } from "@redux/hooks";
import { useDispatch } from "react-redux";
import { API_BASE_URL } from "pages/api/hello";
import { couponItemprops } from "@redux/types/propsTypes";
import { toast } from "react-toastify";
import { addCoupon } from "@redux/reducers/couponReducer";

type Props = {
  className?: string;
};

const CartComponent: React.FC<Props> = ({ className }) => {
  const cartList = useAppSelector(selectCart);
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  var user_id = userInfo?.data?.user_id || userInfo?.user_id;
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const coupon = useAppSelector((state: any) => state.coupon.coupon);

  const dispatch = useDispatch();
  const [code, setCode] = useState("");
  const total_price = cartList
    ?.map((item: any) =>
      item?.warranty_real_price
        ? (item?.warranty_real_price * item.qty) + (item?.vat ? (item?.warranty_real_price * item?.vat) / 100 * (item?.qty) : 0)
        : (item.price * item.qty
        ) + (item?.vat ? (item.price * item?.vat) / 100 * (item?.qty) : 0)
    )
    .reduce((a, b) => a + b, 0);

  const getTotalPrice = () => {
    return cartList
      ?.map((item: any) =>
        item?.warranty_real_price
          ? (item?.warranty_real_price * item.qty) + (item?.vat ? (item?.warranty_real_price * item?.vat) / 100 * (item?.qty) : 0)
          : (item.price * item.qty
          ) + (item?.vat ? (item.price * item?.vat) / 100 * (item?.qty) : 0)
      )
      .reduce((a, b) => a + b, 0);
  };

  const handleCartAmountChange = (amount, product) => {

    dispatch(
      changeCartAmount({
        ...product,
        qty: amount,
        vat: product?.vat && product?.vat,
        product_warranty: null,
      })
    );
  };

  const qtyHandler = (qty: string, id: string) => {

    dispatch(updateCartQty({ qty, id }));

   };
 
  const getTotalPricewithdiscount = () => {
    return (
      // cartList.reduce(
      //   (accumulator, item) => accumulator + (item?.warranty_real_price ? ( item?.warranty_real_price * item.qty).toFixed(2) : (item.price * item.qty).toFixed(2)),
      //   0
      // ) - coupon.amount || 0
      cartList
        ?.map((item: any) =>
          item?.warranty_real_price
            ? (item?.warranty_real_price * item.qty) + (item?.vat ? (item?.warranty_real_price * item?.vat) / 100 * (item?.qty) : 0)
            : (item.price * item.qty
            ) + (item?.vat ? (item.price * item?.vat) / 100 * (item?.qty) : 0)
        )
        .reduce((a, b) => a + b, 0) - coupon.amount || 0
    );
  };
  // var total_price_with_discount = getTotalPricewithdiscount();
  // var total_price_without_discount = getTotalPrice();
  


  const couponHandler = async () => {
    const response = await fetch(
      `${API_BASE_URL}/apply-coupon/${code}/${user_id}/`
    );
    const resposnedata: couponItemprops = await response.json();
    if (resposnedata.status === "You already used this coupon!") {
      toast("You already used this coupon!", {
        style: { color: "red" },
        toastId: "cuponmessageid",
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else if (resposnedata.status === "Invalid coupon!") {
      toast("Invalid coupon!", {
        style: { color: "red" },
        toastId: "cuponmessageid",
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else if (resposnedata.status === "Authentic coupon.") {
      if (total_price < resposnedata?.min_shopping_amount) {
        toast("Your shopping amount is less than minimum shopping amount!", {
          style: { color: "red" },
          toastId: "cuponmessageid",
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      } else {
        dispatch(addCoupon(resposnedata));
        toast(
          `Coupon added successfully. You got ${resposnedata.amount} tk discount.`,
          {
            toastId: "cuponmessageid",
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          }
        );
      }
    }
  };
  return (
    <>
      {/* <ToastContainer containerId="c" /> */}
      <Card1>
        <Styledthead className={className}>
          <Typography fontSize="20px" fontWeight="800" m="3">
            Shopping Cart
          </Typography>
          <div className="web-view">
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  {/* <th>Model</th> */}
                  <th>Quantity</th>
                  <th
                    style={{
                      textAlign: "end",
                    }}
                  >
                    Unit Price
                  </th>
                  <th
                    style={{
                      textAlign: "end",
                    }}
                  >
                    Vat
                  </th>
                  <th
                    style={{
                      textAlign: "end",
                    }}
                  >
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartList?.map((item, ind) => (
                  <tr key={ind}>
                    <td>
                      <img src={item.imgUrl} alt={item.name} />
                    </td>
                    <td>
                      <Typography fontSize="14px" fontWeight="600">
                        {item.name}
                      </Typography>
                      {/* <Typography fontSize="12px" color="text.muted">
                        Test Model
                      </Typography> */}
                    </td>
                    {/* <td>
                      <Typography fontSize="14px" fontWeight="600">
                       {item.mode}
                      </Typography>
                    </td> */}
                    <td>
                      <Typography fontSize="14px" fontWeight="600">
                        {/* <input type="number" value={item.qty} /> */}
                        <div>
                          <input
                            type="number"
                            min={1}
                            max={item.total_quantity}
                            defaultValue={item.qty}
                            value={item.qty}
                            onChange={(e) => {
                              if (e.target.value > item.total_quantity) {
                                toast(
                                  `You can't add more than ${item.total_quantity} quantity!`,
                                  {
                                    style: { color: "red" },
                                    toastId: "cuponmessageid",
                                    position: "top-right",
                                    autoClose: 5000,
                                    hideProgressBar: false,
                                    closeOnClick: true,
                                    pauseOnHover: true,
                                    draggable: true,
                                    progress: undefined,
                                  }
                                );
                              } else {
                                // const value = parseInt(e.target.value);
                                if( Number(e.target.value) >= 1){
                                   qtyHandler(e.target.value, item.id);

                                }
                              }
                            }}
                            style={{
                              width: "50px",
                              height: "30px",
                              textAlign: "center",
                              borderRadius: "5px",
                              border: "0.5px solid #e0e0e0",
                            }}
                          />
                          

                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => handleCartAmountChange(0, item)}
                          >
                            <Icon size="10px">close-line-icon</Icon>
                          </IconButton>
                        </div>
                        *Available Quantity: {item.total_quantity}
                      </Typography>
                    </td>
                    <td>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        textAlign="end"
                      >
                      AED  {Number(item?.warranty_real_price
                          ? item?.warranty_real_price
                          : item.price).toFixed(2)}
                      </Typography>
                    </td>
                    <td>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        textAlign="end"
                      >
                      {item?.vat ? item?.vat : 0}%
                      </Typography>
                    </td>
                    <td>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        textAlign="end"
                      >
                      AED  {Number(
                          item?.warranty_real_price
                            ? (item?.warranty_real_price * item.qty) + (item?.vat ? (item?.warranty_real_price * item?.vat) / 100 * (item?.qty) : 0)
                            : (item.price * item.qty
                            ) + (item?.vat ? (item.price * item?.vat) / 100 * (item?.qty) : 0)).toFixed(2)}

                      </Typography>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>






          <div className="mobile-view">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>

                  <th>Quantity</th>

                  <th
                    style={{
                      textAlign: "end",
                    }}
                  >
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartList.map((item, ind) => (
                  <tr key={ind}>
                    <td>
                      <Typography fontSize="14px" fontWeight="600">
                        {item.name}
                      </Typography>
                    </td>

                    <td>
                      <Typography fontSize="14px" fontWeight="600">
                        {/* <input type="number" value={item.qty} /> */}
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <input
                            type="number"
                            readOnly={item.total_quantity === item.qty}
                            defaultValue={item.qty}
                            value={item.qty}

                            min={1}
                            max={item.total_quantity}
                            onChange={(e) => {
                              if (e.target.value > item.total_quantity) {
                                toast(
                                  `You can't add more than ${item.total_quantity} quantity!`,
                                  {
                                    style: { color: "red" },
                                    toastId: "cuponmessageid",
                                    position: "top-right",
                                    autoClose: 5000,
                                    hideProgressBar: false,
                                    closeOnClick: true,
                                    pauseOnHover: true,
                                    draggable: true,
                                    progress: undefined,
                                  }
                                );
                              } else {
                                if( Number(e.target.value) >= 1){
                                  qtyHandler(e.target.value, item.id);

                               }                              }
                            }}
                            style={{
                              width: "30px",
                              height: "20px",
                              textAlign: "center",
                              borderRadius: "5px",
                              border: "0.5px solid #e0e0e0",
                            }}
                          />

                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => handleCartAmountChange(0, item)}
                          >
                            <Icon size="10px">close-line-icon</Icon>
                          </IconButton>
                        </div>
                      </Typography>
                    </td>
                    <td>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        textAlign="end"
                      >
                      AED  {Number(
                          item?.warranty_real_price
                            ? (item?.warranty_real_price * item.qty) + (item?.vat ? (item?.warranty_real_price * item?.vat) / 100 * (item?.qty) : 0)
                            : (item.price * item.qty
                            ) + (item?.vat ? (item.price * item?.vat) / 100 * (item?.qty) : 0)).toFixed(2)}

                      </Typography>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Grid container spacing={3}>
            <Grid item lg={9}  sm={4} md={7}  >
              {" "}
            </Grid>
            <Grid item lg={3} md={5} sm={8} xs={12}>
              <table>
                <tbody>
                  <tr>
                    <td>
                      <Typography
                        fontSize="16px"
                        fontWeight="bold"
                        textAlign="end"
                      >
                        Sub-Total:
                      </Typography>
                    </td>
                    <td>
                      <Typography
                        fontSize="16px"
                        fontWeight="600"
                        textAlign="end"
                        color="red"
                      >
                      AED  {getTotalPrice().toFixed(2)}
                      </Typography>
                    </td>
                  </tr>

                  {coupon &&
                    coupon?.amount !== undefined &&
                    coupon?.amount !== null && (
                      <tr>
                        <td>
                          <Typography
                            fontSize="16px"
                            fontWeight="bold"
                            textAlign="end"
                          >
                            Coupon-Amount:
                          </Typography>
                        </td>
                        <td>
                          <Typography
                            fontSize="16px"
                            fontWeight="600"
                            textAlign="end"
                            color="red"
                          >
                         AED   {coupon.amount}
                          </Typography>
                        </td>
                      </tr>
                    )}

                  {coupon &&
                    coupon?.amount !== undefined &&
                    coupon?.amount !== null ? (
                    <tr>
                      <td>
                        <Typography
                          fontSize="17px"
                          fontWeight="bold"
                          textAlign="end"
                        >
                          Total:
                        </Typography>
                      </td>
                      <td>
                        <Typography
                          fontSize="17px"
                          fontWeight="600"
                          textAlign="end"
                          color="red"
                        >
                      AED    {getTotalPricewithdiscount().toFixed(2)}
                        </Typography>
                      </td>
                    </tr>
                  ) : (
                    <tr>
                      <td>
                        <Typography
                          fontSize="17px"
                          fontWeight="bold"
                          textAlign="end"
                        >
                          Total:
                        </Typography>
                      </td>
                      <td>
                        <Typography
                          fontSize="17px"
                          fontWeight="600"
                          textAlign="end"
                          color="red"
                        >
                        AED  {getTotalPrice().toFixed(2)}
                        </Typography>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </Grid>
          </Grid>
          <Typography
            fontSize="20px"
            fontWeight="600"
            textAlign="start"
            marginTop="20px"
          >
            What would you like to do next?
          </Typography>
          <Typography
            fontSize="13px"
            fontWeight="500"
            textAlign="start"
            mb="15px"
          >
            Choose if you have a discount code or reward points you want to use
            or would like to estimate your delivery cost.
          </Typography>
          {userInfo ? (
            <div className="couponClass">
              <Grid container spacing={3}>
                <Grid item lg={3} md={3} sm={6} xs={6}>
                  <div />
                </Grid>
                <Grid item lg={4} md={4} sm={12} xs={12}>
                  <TextField
                    placeholder="Promo / Coupon Code"
                    fullwidth
                    className="text1"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </Grid>
                <Grid item lg={2} md={2} sm={4} xs={4}>
                  <Button
                    variant="outlined"
                    fullwidth
                    className="button1"
                    onClick={couponHandler}
                  >
                    Apply Coupon
                  </Button>
                </Grid>

                {/* <Grid item lg={4} md={4} sm={12} xs={12}>
                <TextField
                  placeholder="Enter your gift voucher code here"
                  fullwidth
                  className="text1"
                />
              </Grid>
              <Grid item lg={2} md={2} sm={4} xs={4}>
                <Button variant="outlined" fullwidth className="button1">
                  Apply Voucher
                </Button>
              </Grid> */}
              </Grid>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: "flex",

                  alignItems: "center",
                }}
              >
                <Link href="/login" className="link">
                  <Typography fontSize="15px" fontWeight="500">
                    Login &nbsp;
                  </Typography>
                </Link>
                <Typography fontSize="13px" fontWeight="500">
                  for coupon and voucher facility.
                </Typography>
              </div>
            </>
          )}

          <Grid container spacing={3}>
            <Grid item lg={6} md={6} sm={4} xs={4}>
              <Link href="/">
                <Button
                  className="button-link"
                  variant="contained"
                  // color="white"
                  p="1rem 1.5rem"
                  mt="2rem"
                  mb="1.25rem"
                  borderRadius="5px"
                  bg="#0F3460"
                  style={{
                    color: "white",
                  }}
                >
                  Continue Shopping
                </Button>
              </Link>
            </Grid>
            <Grid item lg={6} md={6} sm={4} xs={4}>
              <Link href={!isLoggedIn ? "/checkout-process" : "/checkout"}>
                <Button
                  className="button-link"
                  variant="contained"
                  // color="white"
                  p="1rem 1.5rem"
                  mt="2rem"
                  mb="1.25rem"
                  borderRadius="5px"
                  bg="#0F3460"
                  ml="70%"
                  style={{
                    color: "white",
                  }}
                >
                  Confirm Order
                </Button>
              </Link>
            </Grid>
          </Grid>
        </Styledthead>
      </Card1>
    </>
  );
};

export default CartComponent;
