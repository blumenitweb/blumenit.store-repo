import React from "react";
import Box from "../Box";
import Grid from "../grid/Grid";
import ProductCard1 from "../product-cards/ProductCard1";
import { H3 } from "../Typography";
import ProductCard19 from "@component/product-cards/ProductCard19";

const RelatedProducts: React.FC<any> = (data) => {
  // const productDatabase = [
  //   {
  //     id: 1,
  //     title: "Apple iPhone 12 Pro Max",
  //     price: 1200,
  //     thumbnail: "/assets/images/products/iphone-12-pro-max-1.jpg",
  //     total_quantity: 10,
  //     discount_type: null,
  //     discount_amount: 25,
  //   },
  //   {
  //     id: 2,
  //     title: "Apple iPhone 12 Pro",
  //     price: 1100,
  //     thumbnail: "/assets/images/products/iphone-12-pro-1.jpg",
  //     total_quantity: 10,
  //     discount_type: null,
  //     discount_amount: 25,
  //   },
  // ]
  return (
    <Box mb="3.75rem">
      <H3 mb="1.5rem">Related Products</H3>
      <Grid container spacing={8}>
        {data?.data?.slice(0, 8).map((item, ind) => (
          <Grid item lg={3} md={4} sm={6} xs={12} key={ind}>
            <ProductCard19 {...item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default RelatedProducts;
