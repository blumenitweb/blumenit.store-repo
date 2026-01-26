import Avatar from "@component/avatar/Avatar";
import Box from "@component/Box";
import Button from "@component/buttons/Button";
import Card from "@component/Card";
import Divider from "@component/Divider";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import Icon from "@component/icon/Icon";
import DashboardLayout from "@component/layout/CustomerDashboardLayout";
// import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import TableRow from "@component/TableRow";
import Typography, { H5, H6, Paragraph } from "@component/Typography";
// import productDatabase from "@data/product-database";
import useWindowSize from "@hook/useWindowSize";
// import { format } from "date-fns";
import { useRouter } from "next/router";
import {API_BASE_URL} from "pages/api/hello";
import React, { Fragment, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { logoutAction } from "@redux/reducers/authReducer";

type OrderStatus = "PENDING" | "PICKED" | "DELIVERED";

const OrderDetails = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const orderId = window.location.href.split("orders/")[1];

  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  const [orderDetails1, setOrderDetails1] = useState<any>();

  const getOrderDetails = async (orderId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/customer/order-details/${orderId}/`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
      );
      if (response.status === 401) {
        toast.error("Your session has expired. Please login again");
        setTimeout(() => {
          dispatch(logoutAction());
          router.push("/login");
        }, 2000);
      }
      const data = await response.json();
      setOrderDetails1(data);
    } catch (error) {
      console.log(error);
      toast.error("Your session has expired. Please login again");
      setTimeout(() => {
        dispatch(logoutAction());
        router.push("/login");
      }, 2000);
    }
  };

  useEffect(() => {
    if (orderId === undefined) {
      router.back();
    }

    if (orderId) {
      getOrderDetails(orderId);
    } else if (token) {
      router.push("/login");
    }
  }, []);

  const orderStatus: OrderStatus = orderDetails1?.order_status === "CANCEL" ? "PENDING" : orderDetails1?.order_status === "RETURN" ? "PENDING" : orderDetails1?.order_status || "PENDING";
  const orderStatusList = ["PENDING", "CONFIRMED", "PICKED-UP", "DELIVERED"];
  const stepIconList = ["package-box", "truck-1", "delivery"];

  const statusIndex = orderStatusList.indexOf(orderStatus);
  const width = useWindowSize();
  const breakpoint = 350;



  return (
    <div>
      {/* <DashboardPageHeader
        title="Order Details"
        iconName="bag_filled"
        button={
          <Button color="primary" bg="primary.light" px="2rem">
            Order Again
          </Button>
        }
      /> */}

      <Card p="2rem 1.5rem" mb="30px">
        <FlexBox
          flexDirection={width < breakpoint ? "column" : "row"}
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          my="2rem"
        >
          {stepIconList.map((item, ind) => (
            <Fragment key={item}>
              <Box position="relative">
                <Avatar
                  size={40}
                  bg={ind <= statusIndex ? "primary.main" : "gray.300"}
                  color={ind <= statusIndex ? "gray.white" : "primary.main"}
                >
                  <Icon size="30px" defaultcolor="currentColor">
                    {item}
                  </Icon>
                </Avatar>
                {ind < statusIndex && (
                  <Box position="absolute" right="0" top="0">
                    <Avatar size={22} bg="gray.200" color="success.main">
                      <Icon size="12px" defaultcolor="currentColor">
                        done
                      </Icon>
                    </Avatar>
                  </Box>
                )}
              </Box>
              {ind < stepIconList.length - 1 && (
                <Box
                  flex={width < breakpoint ? "unset" : "1 1 0"}
                  height={width < breakpoint ? 50 : 4}
                  minWidth={width < breakpoint ? 4 : 50}

                  bg={ind < statusIndex ? "primary.main" : "gray.300"}
                />
              )}
            </Fragment>
          ))}
        </FlexBox>

        {
          orderDetails1?.delivery_date?(
            <>
             <FlexBox justifyContent={width < breakpoint ? "center" : "flex-end"}>
          <Typography
            p="0.5rem 1rem"
            borderRadius="300px"
            bg="primary.light"
            color="primary.main"
            textAlign="center"
          >
            Estimated Delivery Date <b>{orderDetails1?.delivery_date ? orderDetails1?.delivery_date : "No Delivery Date Estimated Yet"}</b>
          </Typography>
        </FlexBox>
            </>
          ):(
            ""
          )
        }

        
      </Card>

      <Card p="0px" mb="30px" overflow="hidden">
        <TableRow bg="gray.200" p="12px" boxShadow="none" borderRadius={0}>
          <FlexBox className="pre" m="6px" alignItems="center">
            <Typography fontSize="14px" color="text.muted" mr="4px">
              Order ID:
            </Typography>
            <Typography fontSize="14px" fontWeight="600">{orderDetails1?.order_id}</Typography>
          </FlexBox>
          <FlexBox className="pre" m="6px" alignItems="center" justifyContent="center">
            <Typography fontSize="14px" color="text.muted" mr="4px">
              Placed on:
            </Typography>
            <Typography fontSize="14px" fontWeight="600">
              {/* {format(new Date(), "dd MMM, yyyy")} */}{orderDetails1?.order_date}
            </Typography>
          </FlexBox>
          <FlexBox className="pre" m="6px" alignItems="center" justifyContent="end">
            <Typography fontSize="14px" color="text.muted" mr="4px">
              Delivered on:
            </Typography>
            <Typography fontSize="14px" fontWeight="600">
              {/* {format(new Date(), "dd MMM, yyyy")} */} {orderDetails1?.delivery_date ? orderDetails1?.delivery_date : orderDetails1?.order_status}
            </Typography>
          </FlexBox>
        </TableRow>

        <Box py="0.5rem">
          {orderDetails1?.order_items?.map((item, index) => (
            <FlexBox
              px="1rem"
              py="0.5rem"
              flexWrap="wrap"
              alignItems="center"
              key={index}
            >
              <FlexBox flex="2 2 260px" m="6px" alignItems="center">
                <Avatar src={item?.product_thumb} size={64} />
                <Box ml="20px">
                  <H6 my="0px">{item?.product_name}</H6>
                  <FlexBox   >
                    <Typography fontSize="14px" color="text.muted">
                      AED {item?.product_price && (item.product_price)} x {item?.quantity} 
                    </Typography>
                    <Typography pl={5}   fontSize="14px" color="text.muted">
                      VAT {item?.product_vat && (item.product_vat)} % 
                    </Typography>
                  </FlexBox>
                </Box>
              </FlexBox>
            
              <FlexBox flex="160px" m="6px" alignItems="center" justifyContent="end">
                <Button className="review-btn" variant="text" color="primary" onClick={() => router.push(`/product/${item.product_slug}`)}>
                  <Typography fontSize="14px">Write a Review</Typography>
                </Button>
              </FlexBox>
            </FlexBox>
          ))}
        </Box>
      </Card>

      <Grid container spacing={6}>
        <Grid item lg={6} md={6} xs={12}>
          <Card p="20px 30px">
            <H5 mt="0px" mb="14px">
              Shipping Address
            </H5>
            {orderDetails1?.delivery_address ? (
              <>
       {orderDetails1?.delivery_address?.map(item => (
  <Paragraph key={item.id} fontSize="14px" my="0px">
    {item?.name ?? ""}&nbsp;
    {item?.phone ?? ""}&nbsp;
    {item?.address ?? ""}&nbsp;
    {item?.city ?? ""}&nbsp;
    {item?.state ?? ""}&nbsp;
    {item?.country?.title ?? ""}&nbsp;
    {item?.pincode ?? ""}
  </Paragraph>
))}
              </>
            ) : (
              <Paragraph fontSize="14px" my="0px">
                Self Pickup
              </Paragraph>
            )}
          </Card>
        </Grid>
        <Grid item lg={6} md={6} xs={12}>
          <Card p="20px 30px">
            <H5 mt="0px" mb="14px">
              Total Summary
            </H5>
            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              {orderDetails1?.warranty_price > 0 ? (
                <Typography fontSize="14px" color="text.hint">Sub Total (Inclusive of warranty):</Typography>
              ) : (
                <Typography fontSize="14px" color="text.hint">Sub Total (Inclusive of warranty):</Typography>
              )}
              {/* <Typography fontSize="14px" color="text.hint">
                Subtotal(Inclusive of warranty):
              </Typography> */}
              <H6 my="0px">AED {Number(orderDetails1?.sub_total).toFixed(2)}</H6>
            </FlexBox>
            {/* {orderDetails1?.warranty_price >=0 && (
              <FlexBox
                justifyContent="space-between"
                alignItems="center"
                mb="0.5rem"
              >
                <Typography fontSize="14px" color="text.hint">
                  Warranty:
                </Typography>
                <H6 my="0px">AED {Number(orderDetails1?.warranty_price).toFixed(2)}</H6>
              </FlexBox>
            )} */}

<FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              <Typography fontSize="14px" color="text.hint">
                Discount:
              </Typography>
              <H6 my="0px">{orderDetails1?.discount_amount ? (
                <>
                  AED {Number(orderDetails1?.discount_amount).toFixed(2)}
                </>
              ) : (
                <>
                  0
                </>
              )
              }</H6>
            </FlexBox>

            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              <Typography fontSize="14px" color="text.hint">
                Coupon Discount:
              </Typography>
              <H6 my="0px">{orderDetails1?.coupon_discount_amount ? (
                <>
                  AED {Number(orderDetails1?.coupon_discount_amount).toFixed(2)}
                </>
              ) : (
                <>
                  0
                </>
              )
              }</H6>
            </FlexBox>
         
            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              <Typography fontSize="14px" color="text.hint">
                Vat:
              </Typography>
              <H6 my="0px">{orderDetails1?.vat_amount ? (
                <>
                  AED {Number(orderDetails1?.vat_amount).toFixed(2)}
                </>
              ) : (
                <>
                  0%
                </>
              )
              }</H6>
            </FlexBox>

         {orderDetails1?.platform_charge > 0.00 && (
         

            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              <Typography fontSize="14px" color="text.hint">
                {orderDetails1?.payment_title} charge:
              </Typography>
              <H6 my="0px">AED {Number(orderDetails1?.platform_charge).toFixed(2)}</H6>
            </FlexBox>
          )}

            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="0.5rem"
            >
              <Typography fontSize="14px" color="text.hint">
                Shipping fee:
              </Typography>
              <H6 my="0px">{orderDetails1?.shipping_cost ? (
                <>
                  AED {Number(orderDetails1?.shipping_cost).toFixed(2)}
                </>
              ) : (
                <>
                  Free
                </>
              )
              }</H6>
            </FlexBox>
            
            <Divider mb="0.5rem" />

            <FlexBox
              justifyContent="space-between"
              alignItems="center"
              mb="1rem"
            >
              <H6 my="0px">Total</H6>
              <H6 my="0px">AED {Number(orderDetails1?.total_price).toFixed(2)}</H6>
            </FlexBox>
            <Typography fontSize="14px">Paid by {orderDetails1?.payment_title}</Typography>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
};

OrderDetails.layout = DashboardLayout;

export default OrderDetails;
