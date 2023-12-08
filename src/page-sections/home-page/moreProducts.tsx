import { FC } from "react";
import Grid from "@component/grid/Grid";
import Container from "@component/Container";
import ProductCard19 from "@component/product-cards/ProductCard19";

import { H2 } from "@component/Typography";
import FlexBox from "@component/FlexBox";
import { SingleProductProps } from "@models/apiProps";

// ====================================================
type Props = { products: SingleProductProps[] };
// ====================================================

const MoreProducts: FC<Props> = ({ products }) => {
  return (
    <Container mb="70px">
      <FlexBox
        justifyContent="space-between"
        alignItems="center"
        flexDirection="column"
        textAlign="center"
        mb="1.5rem"
      >
        <h2
          style={{
            lineHeight: "1px",
            fontSize: "25px",
            fontFamily: "montserrat",
            fontWeight: "bold",
          }}
          className="featureHEader"
        >
          Featured Products
        </h2>
      </FlexBox>

      <Grid container spacing={6}>
        {products.map((product, ind) => (
          <Grid item lg={2} md={4} sm={6} xs={12} key={ind}>
            <ProductCard19 {...product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default MoreProducts;
