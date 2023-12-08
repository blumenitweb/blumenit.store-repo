import { Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import Grid from "@component/grid/Grid";
import { API_BASE_URL } from "pages/api/hello";
import { useRouter } from "next/router";
import { setVendorProduct } from "@redux/reducers/vendorListReducers";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@redux/hooks";
import ProductCard1 from "@component/product-cards/ProductCard1";
import FlexBox from "@component/FlexBox";
import { SemiSpan } from "@component/Typography";
import BrandPagination from "@component/pagination/BrandPagination";
import Spinner from "@component/Spinner";
import ProductCard19 from "@component/product-cards/ProductCard19";

const VendorProductList = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const id = router.query.id;
  const page = router.query.page;

  const [isLoading, setIsLoading] = useState(true);

  const callApis = async () => {
    try {
      const [resCate] = await Promise.all([
        fetch(
          `${API_BASE_URL}/product-list/?seller=${id}&page=${page}&page_size=20`
        ),
      ]);

      const data: any = await resCate.json();
      dispatch(setVendorProduct(data));
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      callApis();
    }
  }, [id]);

  const vendorProduct = useAppSelector(
    (state: any) => state.Vendor.vendorProduct
  );

  var pagecount = vendorProduct?.count && vendorProduct?.count / 20;

  if (isLoading) {
    // Render a loader while the API is being called
    return (
      <Typography height="100vh">
        <Spinner
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",

            transform: "translate(-50%, -50%)",
          }}
        />
      </Typography>
    );
  }
  return (
    <Typography>
      {vendorProduct?.results?.length > 0 ? (
        <>
          <Grid container spacing={6}>
            {vendorProduct?.results?.map((item, ind) => (
              <Grid key={ind} item lg={2.4} md={3} sm={6} xs={12}>
                <ProductCard19 {...item} />
              </Grid>
            ))}
          </Grid>
          <FlexBox
            flexWrap="wrap"
            justifyContent="space-between"
            alignItems="center"
            mt="32px"
          >
            <SemiSpan>
              Showing {vendorProduct?.results?.length} of {vendorProduct?.count}{" "}
              Products
            </SemiSpan>
            <BrandPagination
              pageCount={pagecount}
              vendorProductData={
                vendorProduct?.results && vendorProduct?.results
              }
              id={id}
              // page3={1}
            />
          </FlexBox>
        </>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h1>Sorry, No Product Found</h1>
        </div>
      )}
    </Typography>
  );
};

VendorProductList.layout = NavbarLayout;

export default VendorProductList;
