import { Typography } from "@mui/material";
import Link from "next/link";
import React, { useEffect } from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import Card from "@component/Card";
import { H2 } from "@component/Typography";
import Grid from "@component/grid/Grid";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@redux/hooks";
import { API_BASE_URL } from "pages/api/hello";
import { storeVendorProductList } from "@redux/reducers/vendorListReducers";

const VendorList = () => {
    const dispatch = useDispatch();

    const callApis = async () => {
        try {
            const resCate = await fetch(`${API_BASE_URL}/seller-list/`);
            const data = await resCate.json();

            // Defensive: Ensure data is an array
            dispatch(storeVendorProductList(Array.isArray(data) ? data : []));
        } catch (error) {
            console.log("Error fetching vendors:", error);
        }
    };

    useEffect(() => {
        callApis();
    }, []);

    const vendor = useAppSelector((state: any) => state.Vendor.productByVendor);

    return (
        <div>
            <Card>
                <div style={{ margin: "1rem" }}>
                    <H2 style={{ paddingTop: "1rem", marginBottom: "1rem" }}>
                        Vendors
                    </H2>
                    <div
                        style={{
                            borderBottom: "1px solid lightgray",
                            marginBottom: "1.5rem",
                        }}
                    ></div>

                    <Grid container width="100%" spacing={6}>
                        {Array.isArray(vendor) && vendor.length > 0 ? (
                            vendor.map((item) => (
                                <Grid item lg={2} md={2.39} sm={4} xs={4} key={item?.id}>
                                    <Link href={`/vendor-product-list?id=${item?.id}&page=1`} passHref>
                                        <a>
                                            <Card
                                                display="block"
                                                textAlign="center"
                                                backgroundColor="#F3F3F3"
                                                alignItems="center"
                                                p="0.75rem"
                                                boxShadow="small"
                                                height="151px"
                                                width="168px"
                                                borderRadius={5}
                                                hoverEffect
                                            >
                                                {item?.logo ? (
                                                    <img
                                                        src={item?.logo}
                                                        alt="logo"
                                                        height="100%"
                                                        width="100%"
                                                    />
                                                ) : null}
                                            </Card>
                                            <Typography
                                                textAlign="center"
                                                fontWeight="600"
                                                fontSize="16px"
                                            >
                                                {item?.name}
                                            </Typography>
                                        </a>
                                    </Link>
                                </Grid>
                            ))
                        ) : (
                            <Typography>No Vendors Found</Typography>
                        )}
                    </Grid>
                </div>
            </Card>
        </div>
    );
};

VendorList.layout = NavbarLayout;

export default VendorList;
