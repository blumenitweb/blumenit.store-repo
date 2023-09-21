import Grid from "@component/grid/Grid";
import styled from "styled-components";

import Link from "next/link";
import React from "react";
import Container from "../Container";
import FlexBox from "@component/FlexBox";
// import { H2 } from "@component/Typography";
// import { marginLeft } from "styled-system";
const ProductBanner: React.FC <any>= (data) => {

  return (
    <Container mt="40px"  mb="40px">
      <Grid container spacing={3}>
        {data?.data?.map((item: any, ind: any) => (
          <Grid item xs={12} lg={4} md={6} key={ind}>
            <Link 
            // href={`${item?.banner_link}`}
            href={`${item?.image_url}`}
            >
          <FlexBox
            style={{
              cursor:"pointer",
              backgroundImage: `url(${item?.image})`,
              width: "100%",
              backgroundRepeat: "no-repeat",
              borderRadius: "10px",
              backgroundSize: "cover",
              backgroundPosition: "center",
              maxHeight:"260px",

            }}
          >
            <HeadLine>
              <h2>{item?.bold_text && item?.bold_text}</h2>
              <h5>{item?.small_text && item?.small_text}</h5>
              {/* <h2>Offer</h2> */}
            </HeadLine>
          </FlexBox>
          </Link>
        </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export const HeadLine = styled.div`
  color: white;
  margin-left: 30px;
  margin-top: 40px;
  height: 30vh;
  width: 100%;
`;

export default ProductBanner;
