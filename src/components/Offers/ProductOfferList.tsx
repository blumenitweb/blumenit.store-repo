import React from "react";
import { SemiSpan } from "@component/Typography";
import Grid from "@component/grid/Grid";
import { Paragraph } from "@component/Typography";
import FlexBox from "@component/FlexBox";
import Box from "@component/Box";
import Container from "@component/Container";
import Card from "@component/Card";
import { useRouter } from "next/router";
import BrandPagination from "@component/pagination/BrandPagination";
import { useAppSelector } from "@redux/hooks";
import { setSortById } from "@redux/reducers/offerReducer";
import { useDispatch } from "react-redux";
import BrandProductCard1 from "@component/product-cards/BrandProductCard1";

const ProductOfferList: React.FC<any> = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const id = router.query.id;
  const offerD = useAppSelector((state) => state.offer.offerProductList);
  const sortById = useAppSelector((state) => state.offer.sortById);
  var pagecount = offerD?.count && offerD?.count / 20;
  const data = offerD?.results;
  return (
    <Container mb={5}>
      <Box pt="20px">
        {/* <ToastContainer containerId="f" draggable={false} /> */}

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
            Offer Items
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
                value={sortById}
                onChange={(e) => {
                  dispatch(setSortById(e.target.value));
                }}
              >
                <option value={0}>Select....</option>
                <option value={1}>Price Low to High</option>
                <option value={2}>Price High to Low</option>
              </select>
            </Box>

       


          </FlexBox>
        </FlexBox>
      </Box>
      <Paragraph style={{ borderBottom: "1px solid lightgray" }}></Paragraph>
      <FlexBox>
        <Box mt={3} flex="1 1 0" minWidth="0px">

          <Grid container spacing={6}>
            {data?.map((item, ind) => (
              <Grid item lg={2.4} md={3} sm={6} xs={12} key={ind}>
                <BrandProductCard1 hoverEffect {...item} />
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
              Showing {offerD?.results?.length} of {offerD?.count} Products
            </SemiSpan>
            <BrandPagination
              pageCount={pagecount}
              offerData={offerD?.results && offerD?.results}
              id={id}
            // page3={1}
            />
          </FlexBox>
        </Box>
      </FlexBox>



    </Container>
  );
};

export default ProductOfferList;
