import Box from "@component/Box";
import Card from "@component/Card";
import Container from "@component/Container";
 import Image from "@component/Image";
// import Table from "@component/table/table";
import Grid from "../components/grid/Grid";
import Typography, { H2, Paragraph, Span } from "@component/Typography";

import React, { useRef, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import OrderCartDetail from "@component/order-detail/OrderCartDetail";
import { useAppSelector } from "@redux/hooks";
import { Card1 } from "@component/Card1";

const orderDetailsPrint = () => {
    const checkoutDetails1 = useAppSelector((state) => state.order.orderDetails);
    const homeInfo = useAppSelector((state) => state.homeData.homeInfo);
    const printRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => printRef.current,
    });
    
    useEffect(() => {
        handlePrint();
    }, []);



    return (
        <Container>
            <Card
                ref={printRef}
                mt="100px"
                p="40px 40px"
                boxShadow="regular"
                bg="primary.white"
            >

                <Grid container spacing={6}>
                    <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box cursor="pointer">
                        <Image
                            width="220"
                            height="80"
                            src={homeInfo[0]?.header_logo}
                            alt="logo"
                        />
                    </Box>
                    </Grid>
                    <Grid item lg={6} md={6} sm={12} xs={12}>
                    <Box>
                        <H2 color="black">Blumen Computer Trading LLC.</H2>
                        <Typography  alignItems="center">
                            <Paragraph color="black" fontWeight="bold">
                                Phone :
                                <Span fontWeight="normal" pr="10px">
                                    {" "}
                                    {homeInfo[0]?.phone}
                                </Span>
                            </Paragraph>
                            <Paragraph color="black" fontWeight="bold">
                                Email :<Span fontWeight="normal"> {homeInfo[0]?.email}</Span>
                            </Paragraph>
                        </Typography>
                        <Paragraph color="black" fontWeight="bold">
                            Website :<Span fontWeight="normal"> https://blumenit.com/</Span>
                        </Paragraph>
                    </Box>
                    </Grid>

                </Grid>



                
                <Box mt="10px">
                    <Grid container flexWrap="wrap-reverse" spacing={6}>
                        <Grid item lg={6} md={6} xs={12}>
                            {/* <OrderSummary checkoutDetails1={checkoutDetails1} /> */}
                            <>
                                <Card1 mt={3} mb={3}>
                                    <Paragraph fontSize={15} fontWeight={900}>Thank  you for your purchase </Paragraph>
                                    <Paragraph mt={3} fontSize={13} color="#666666">Your order reference is {checkoutDetails1 && checkoutDetails1?.id}.</Paragraph>
                                    <Paragraph fontSize={13} color="#666666"> You will receive a confirmation e-mail in a moment</Paragraph>
                                    <Paragraph fontSize={13} color="#666666">Email : {checkoutDetails1?.user_email}</Paragraph>


                                </Card1>
                                <Card1 mt={3} mb={3}>
                                    <Paragraph>Order Summary</Paragraph>
                                    {checkoutDetails1?.order_items && checkoutDetails1?.order_items?.map((item: any) => (
                                        <>
                                            <div style={{ border: "1px solid #E3E3E3", padding: "10px" }}>

                                                <Grid container spacing={4}>
                                                    <Grid item lg={4} md={6} sm={12} xs={12}>
                                                    <img src={item.product_thumb} alt="" width="100%" height={120} />


                                                    </Grid>
                                                    <Grid item lg={8} md={6} sm={12} xs={12}>
                                                    <Paragraph   fontSize={13} color="#666666"> {item.product_title}</Paragraph>
                                                    <Typography mt={3}>
                                                    <Paragraph mt={2} color="#E9590F" fontSize={18}>AED: {item?.unit_price_after_add_warranty !== 0 ? (item?.unit_price_after_add_warranty) : (item?.unit_price)} </Paragraph>
                                                    <Paragraph fontSize={14} color="#666666"> {item?.product_warranty_title && item?.product_warranty_title}</Paragraph>
                                                    <Paragraph fontSize={14} color="#666666"> SKU: {item.product_sku}</Paragraph>

                                                    <Paragraph fontSize={14} color="#666666"> Qty: {item.quantity}</Paragraph>

                                                    </Typography>

                                                    </Grid>
                                                </Grid>
                                                
                                                <div style={{ marginLeft: "15px" }}>
                                                    
                                                </div>
                                            </div>
                                        </>
                                    ))}
                                </Card1>


                            </>
                        </Grid>
                        <Grid item lg={6} md={6} xs={12}>
                            <OrderCartDetail checkoutDetails1={checkoutDetails1} />
                        </Grid>
                    </Grid>
                </Box>
            </Card>
        </Container>
    );
};

export default orderDetailsPrint;

