import React from "react";
import Container from "@component/Container";
import { Paragraph, SemiSpan } from "@component/Typography";
import Grid from "@component/grid/Grid";
import Card from "@component/Card";
// import productDatabase from "@data/product-database";

import Typography from "@component/Typography";
// import { ToastContainer } from "react-toastify";
import FlexBox from "@component/FlexBox";
import Box from "@component/Box";
// import IconButton from "@component/buttons/IconButton";
// import Icon from "@component/icon/Icon";
import BrandProductCard from "@component/product-cards/BrandProductCard";
import BrandPagination from "@component/pagination/BrandPagination";
import { useRouter } from "next/router";
import { setSortBy, setSortByPrice } from "@redux/reducers/brandReducer";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@redux/hooks";

const BrandsAdata: React.FC<any> = () => {
  const router = useRouter();
  const id = router.query.id;
  const brandProduct = useAppSelector((state) => state.brand.productByBrand);
  const sortByPriceId = useAppSelector((state) => state.brand.sortByPrice);
  const sortById = useAppSelector((state) => state.brand.sortBy);
  var pagecount = brandProduct?.count && brandProduct?.count / 20;
  const dispatch = useDispatch();


  return (
    <Container mb={5} >
      {brandProduct?.results ? (
        <>
          <Box pt="20px">
            {/* <ToastContainer containerId="b" draggable={false} /> */}

            <FlexBox
              p="1.25rem"
              flexWrap="wrap"
              justifyContent="space-between"
              alignItems="center"
              mb="55px"
              elevation={5}
              as={Card}
            >
              <Paragraph fontSize={25} fontWeight={500}>
                {brandProduct?.results && brandProduct?.results[0]?.brand?.title}
              </Paragraph>
              <FlexBox alignItems="center" flexWrap="wrap">
                <Paragraph color="text.muted" mr="1rem">
                     Sort By :
                </Paragraph>
                <Box flex="1 1 0" mr="1.75rem" minWidth="150px">
                  <select
                    style={{
                      width: "100%",
                      height: "40.5px",
                      border: "1px solid #e5e5e5",
                      borderRadius: "5px",
                      padding: "0 10px",
                      fontSize: "14px",
                      color: "#666666",
                      outline: "none",
                    }}
                    value={sortByPriceId}
                    onChange={(e) => {
                      dispatch(setSortByPrice(e.target.value));
                    }}
                  >
                    <option value={0}>Select....</option>
                    <option value={1}>Price Low to High</option>
                    <option value={2}>Price High to Low</option>
                  </select>
                </Box>

                <Paragraph color="text.muted" mr="1rem">
                     Sort By :
                </Paragraph>
                <Box flex="1 1 0" mr="1.75rem" minWidth="150px">
                  <select
                    style={{
                      width: "100%",
                      height: "40.5px",
                      border: "1px solid #e5e5e5",
                      borderRadius: "5px",
                      padding: "0 10px",
                      fontSize: "14px",
                      color: "#666666",
                      outline: "none",
                    }}
                    value={sortById}
                    onChange={(e) => {
                      dispatch(setSortBy(e.target.value));
                    }}
                  >
                    <option value={0}>Select....</option>
                    <option value={1}>Popularity</option>
                    <option value={2}>Newest</option>
                  </select>
                </Box>
              </FlexBox>
            </FlexBox>

          </Box>
          {/* <Paragraph style={{ borderBottom: "1px solid lightgray" }}></Paragraph> */}

          <Typography>

            <FlexBox>
              <Box mt={3} flex="1 1 0" minWidth="0px">

                <Grid container spacing={6}>
                  {brandProduct?.results?.map((item, ind) => (
                    <Grid item lg={2.4} md={3} sm={6} xs={12} key={ind}>
                      <BrandProductCard hoverEffect {...item} />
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
                    Showing {brandProduct?.results?.length} of {brandProduct?.count} Products
                  </SemiSpan>
                  <BrandPagination
                    pageCount={pagecount}
                    brandData={brandProduct?.results && brandProduct?.results}
                    id={id}
                
                  />
                </FlexBox>
              </Box>
            </FlexBox>
          </Typography>
        </>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h1>Sorry, No Product Found</h1>
        </div>
      )}
    </Container>


  );
};



export default BrandsAdata;
