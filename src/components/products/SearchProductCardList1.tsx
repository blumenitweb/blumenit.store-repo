import React from "react";
import Grid from "../grid/Grid";
import ProductCard1 from "../product-cards/ProductCard1";
import ProductCard19 from "@component/product-cards/ProductCard19";

export interface ProductCard1ListProps {}

const SearchProductCard1List: React.FC<any> = (categoriesData) => {
  return (
    <div>
      <Grid container spacing={6}>
        {categoriesData?.categoriesData?.map((item, ind) => (
          <Grid item lg={2.4} md={3} sm={6} xs={12} key={ind}>
            <ProductCard19 {...item} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default SearchProductCard1List;
