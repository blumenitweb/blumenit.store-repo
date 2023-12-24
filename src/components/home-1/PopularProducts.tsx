import Box from "@component/Box";
import React, { useEffect, useState } from "react";
import useWindowSize from "../../hooks/useWindowSize";
import Carousel from "../carousel/ProductCarousel";
import Container from "@component/Container";
import Typography, { Paragraph } from "@component/Typography";
import styled from "styled-components";
// import { useRouter } from "next/router";
import HomeProductCard from "@component/product-cards/HomeCard";
import { useSelector } from "react-redux";
import {
  changePopularProducts,
  getselectedPopularProduct,
  // getselectedPopularProduct,
} from "@redux/reducers/homeReducer";
import { selectCategoryList } from "@redux/reducers/categoryReducer";
import { useDispatch } from "react-redux";
import { CategoriesProps } from "@redux/types/apiProps";

const PopularProducts = ({ data }: { data: any }) => {
  const dispatch = useDispatch();
  // const router = useRouter();
  const getCategories = useSelector(selectCategoryList);
  const selected = useSelector(getselectedPopularProduct);
  const [visibleSlides, setVisibleSlides] = useState(5);
  const width = useWindowSize();
  const slicegetCategories = getCategories?.slice(0, 8);

  useEffect(() => {
    if (width < 500) setVisibleSlides(2);
    else if (width < 650) setVisibleSlides(2);
    else if (width < 950) setVisibleSlides(4);
    else setVisibleSlides(5);
  }, [width]);

  const handleChangePopoularProduct = (item: CategoriesProps) => {
    dispatch(changePopularProducts(item.id));
    // router.push(`category?id=${item.id}&type=cate&page=1`);
  };
  return (
    <Container>
      <PopularStyled>
        <Paragraph color="#333E48" fontSize={25} fontWeight={800}>
          Popular Products
        </Paragraph>

        <Typography>
          <CategoryItem>
            <Category
              {...(selected === 0 && { style: { color: "#FF5B60" } })}
              onClick={() => dispatch(changePopularProducts(0))}
            >
              All
            </Category>

            {slicegetCategories?.slice(0.5).map((i) => (
              <Category
                {...(selected === i.id && { style: { color: "#FF5B60" } })}
                key={i.id.toString()}
                onClick={() => handleChangePopoularProduct(i)}
              >
                {i.title}
              </Category>
            ))}
          </CategoryItem>
        </Typography>
      </PopularStyled>

      {width <= 500 ? (
        <Box mt="1rem" mb="40px">
          {data?.length > 0 ? (
            <Carousel
              totalSlides={data?.length}
              visibleSlides={visibleSlides}
              infinite={true}
              autoPlay={data?.length > 5 ? true : false}
              showArrow={false}
              spacing="10px"
            >
              {data?.map((item) => (
                <Box py="0.25rem" key={item.id.toString()}>
                  <HomeProductCard item={item} />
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
              }}
            >
              No Products Found
            </Typography>
          )}
        </Box>
      ) : (
        <Box mt="1rem" mb="40px">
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
                  <HomeProductCard item={item} />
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
              }}
            >
              No Products Found
            </Typography>
          )}
        </Box>
      )}
    </Container>
  );
};

export const PopularStyled = styled.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 1100px) {
    display: block;
  }
`;
export const Category = styled.a`
  padding-right: 15px;
  font-size: 16px;
  cursor: pointer;
  text-align: center;
  display: inline-block;
  align-items: center;
`;
export const CategoryItem = styled.div`
  text-align: center;

  @media (max-width: 1100px) {
    margin-top: 20px;
  }
`;

export default PopularProducts;
