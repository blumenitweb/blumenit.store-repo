import Box from "@component/Box";
import React, { useEffect, useState } from "react";
import useWindowSize from "../../hooks/useWindowSize";
import Carousel from "../carousel/ProductCarousel";
import Container from "@component/Container";
import Typography, { Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";
import styled from "styled-components";
import HomeProductCard from "@component/product-cards/HomeCard";
import { CategoriesProps } from "@redux/types/apiProps";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { changeGamingPopularProducts } from "@redux/reducers/homeReducer";
import ProductCard19 from "@component/product-cards/ProductCard19";

const GamingPopularProducts = ({ data, data2 }: { data: any; data2: any }) => {
  var subData = data2?.slice(0, 8);
  const dispatch = useDispatch();

  // const router = useRouter();
  // const getCategories = useSelector(selectCategoryList);
  const selected = useSelector((state: any) => state.homeData.selectedGaming);
  const [visibleSlides, setVisibleSlides] = useState(5);
  const width = useWindowSize();

  useEffect(() => {
    if (width < 500) setVisibleSlides(2);
    else if (width < 650) setVisibleSlides(3);
    else if (width < 950) setVisibleSlides(4);
    else setVisibleSlides(5);
  }, [width]);

  const handleChangePopoularProduct = (item: CategoriesProps) => {
    dispatch(changeGamingPopularProducts(item.id));
  };
  return (
    <Container style={{ marginTop: "40px" }}>
      <Grid mb={5} container spacing={7}>
        <Grid item sm={4} lg={4} xs={12}>
          <Paragraph fontSize={20} fontWeight={800}>
            Popular Products
          </Paragraph>
        </Grid>
        <Grid item sm={8} lg={8} xs={12}>
          <CategoryItem>
            <Category
              {...(selected === 0 && { style: { color: "#FF5B60" } })}
              onClick={() => dispatch(changeGamingPopularProducts(0))}
            >
              All
            </Category>

            {subData?.slice(0.3).map((i) => (
              <Category
                style={{ color: selected === i.id ? "#F73F00" : null }}
                onClick={() => handleChangePopoularProduct(i)}
                // href={`category?id=${i.id}&type=cate&page=1`}
              >
                {i.title}
              </Category>
            ))}
            {/* <Category href="/laptop">Laptop</Category>
            <Category href="/processor">Processor (CPU)</Category>
            <Category href="/graphics">Graphics Card</Category>
            <Category href="/monitor">Monitor</Category>
            <Category href="/camera">Camera</Category>
            <Category href="/power">Power Supply</Category> */}
          </CategoryItem>
        </Grid>
      </Grid>

      <Box mt="1rem" mb="-0.25rem">
        {data?.length > 0 ? (
          <Carousel
            totalSlides={data?.length}
            visibleSlides={visibleSlides}
            infinite={true}
            autoPlay={data?.length > 5 ? true : false}
            showArrow={true}
            spacing="10px"
          >
            {data?.map((item) => (
              <Box py="0.25rem" key={item.id.toString()}>
                <ProductCard19 {...item} />
              </Box>
            ))}
          </Carousel>
        ) : (
          <Typography
            style={{
              textAlign: "center",
              fontSize: "20px",
              fontWeight: 600,
              color: "#333E48",
              margin: "50px",
            }}
          >
            No Products Found
          </Typography>
        )}
      </Box>
    </Container>
  );
};

export const Category = styled.a`
  margin-right: 20px;
  line-height: 30px;
  cursor: pointer;
`;
export const CategoryItem = styled.div`
  display: flex;
  float: right;
  text-align: center;

  @media screen and (max-width: 910px) {
    display: block;
  }
`;

export default GamingPopularProducts;
