import Box from "@component/Box";
import Grid from "@component/grid/Grid";
import ProductCard1 from "@component/product-cards/ProductCard1";
import { H2 } from "@component/Typography";
import productDatabase from "@data/product-database";
import React from "react";

export interface Section7Props {}

const Section7: React.FC<Section7Props> = () => {
  return (
    <Box mb="3.75rem">
      <H2 mb="1.5rem">Trending Items</H2>

      <Grid container spacing={6}>
        <Grid item md={4} xs={12}>
          <ProductCard1
            id={3425442}
            title="KSUS ROG Strix G15"
            price={1100}
            total_quantity={10}
            thumbnail={productDatabase[100].imgUrl}
          />
        </Grid>
        <Grid item md={8} xs={12}>
          <Grid container spacing={6}>
            {productDatabase.map((item) => (
              <Grid item lg={4} sm={6} xs={12} key={item.title}>
                <ProductCard1
                  id={parseInt(item.id)}
                  title={item.title}
                  price={item.price}
                  thumbnail={item.imgUrl}
                  total_quantity={10}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Section7;
