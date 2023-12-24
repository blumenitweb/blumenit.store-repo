import React from "react";
import { H2 } from "@component/Typography";
import Typography from "@component/Typography";
import Grid from "@component/grid/Grid";
import BlogCard from "@component/product-cards/BlogCard";
import { Paragraph } from "@component/Typography";
import FlexBox from "@component/FlexBox";
import Box from "@component/Box";
const AllBolg: React.FC<any> = (data) => {
  return (
    <Typography>
      <H2 textAlign="center">Blumenit Blog</H2>
      <Paragraph textAlign="center">
        The latest updates, promotions & interesting picks from Blumenit.
      </Paragraph>
      <FlexBox mt={4}>
        <Box flex="1 1 0" minWidth="0px">
          <Grid container spacing={6}>
            {data?.data?.results?.map((item, ind) => (
              <Grid item lg={4} sm={6} xs={12} key={ind}>
                <BlogCard hoverEffect {...item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </FlexBox>
    </Typography>
  );
};

export default AllBolg;
