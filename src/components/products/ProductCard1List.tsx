import React from "react";
import { useSelector } from "react-redux";

import { selectFilteredProducts } from "@redux/reducers/filteredProducts";
import Grid from "../grid/Grid";

import ProductCard19 from "@component/product-cards/ProductCard19";

export interface ProductCard1ListProps {}

const ProductCard1List: React.FC<any> = () => {
  const { filteredProducts } = useSelector(selectFilteredProducts);

  return (
    <div>
      {filteredProducts?.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <h3>No products found</h3>
        </div>
      )}
      <Grid container spacing={6}>
        {filteredProducts?.map((item, ind) => (
          <Grid item lg={4} sm={6} xs={12} key={ind}>
            <ProductCard19 {...item} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default ProductCard1List;
