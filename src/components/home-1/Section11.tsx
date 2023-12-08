// import productDatabase from "@data/product-database";
import React from "react";
import CategorySectionHeader from "../CategorySectionHeader";
import Container from "../Container";
import Grid from "../grid/Grid";
import ProductCard1 from "../product-cards/ProductCard1";
import ProductCard19 from "@component/product-cards/ProductCard19";

const Section11: React.FC = () => {
  const productDatabase = [
    {
      id: 1,
      title: "Apple iPhone 12 Pro Max",
      price: 1200,
      thumbnail: "/assets/images/products/iphone-12-pro-max-1.jpg",
      total_quantity: 10,
      discount_type: null,
      discount_amount: 25,
    },
    {
      id: 2,
      title: "Apple iPhone 12 Pro",
      price: 1100,
      thumbnail: "/assets/images/products/iphone-12-pro-1.jpg",
      total_quantity: 10,
      discount_type: null,
      discount_amount: 25,
    },
  ];

  return (
    <Container mb="70px">
      <CategorySectionHeader title="More For You" seeMoreLink="#" />
      <Grid container spacing={6}>
        {productDatabase.map((item, ind) => (
          <Grid item lg={3} md={4} sm={6} xs={12} key={ind}>
            <ProductCard19 {...item} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Section11;
// title,
//   price,
//   thumbnail,
//   total_quantity,
//   discount_type,
//   discount_amount,
//   id,
//demo data
