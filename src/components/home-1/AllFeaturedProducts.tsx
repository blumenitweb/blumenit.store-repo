import HomeProductCard from "@component/product-cards/HomeCard";

import React from "react";
import { HomeProduct } from "@redux/types/apiProps";
import Box from "../Box";
import Container from "../Container";
import FlexBox from "../FlexBox";
import Grid from "../grid/Grid";

const AllFeaturedProducts = ({ data }: { data: HomeProduct[] }) => {
  // const [selected, setSelected] = useState("");

  // const handleCategoryClick = ({ target: { id: brand } }) => {
  //   if (selected.match(brand)) {
  //     setSelected("");
  //   } else setSelected(brand);
  // };

  return (
    <Container mb="40px">
      <FlexBox>
        <Box flex="1 1 0" minWidth="0px">
          <Grid container spacing={3}>
            {data?.map((item) => (
              <Grid item lg={2.4} md={3} sm={6} xs={12} key={item.id.toString()}>
                <HomeProductCard item={item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </FlexBox>
    </Container>
  );
};

export default AllFeaturedProducts;
