import Box from "@component/Box";
import React, { useEffect, useState } from "react";
import useWindowSize from "../../hooks/useWindowSize";
import Carousel from "../carousel/Carousel";
import AllBrand1 from "../product-cards/AllBrand1";
import Card from "@component/Card";
import Container from "@component/Container";
import styled from "@emotion/styled";
// import { useSelector } from "react-redux";
// import { getHomeData } from "@redux/reducers/homeReducer";

const AllBrands: React.FC<any> = (data) => {
  // const { brands } = useSelector(getHomeData);
  const [visibleSlides, setVisibleSlides] = useState(4);
  const width = useWindowSize();

  useEffect(() => {
    if (width < 500) setVisibleSlides(2);
    else if (width < 650) setVisibleSlides(2);
    else if (width < 950) setVisibleSlides(4);
    else setVisibleSlides(6);
  }, [width]);

  return (
    <div>
      <Container mt="-40px" mb="-40px">
        <Brand>
          <Card className="brandCard">
            <Carousel
              totalSlides={data?.data?.length}
              visibleSlides={visibleSlides}
            >
              {data?.data?.map((item, ind) => (
                <Box alignItems="center" key={ind}>
                  <AllBrand1 imgUrl={item?.logo} />
                </Box>
              ))}
            </Carousel>
          </Card>
        </Brand>
      </Container>
    </div>
  );
};

// const productList = [
//   {
//     imgUrl: "/assets/images/brands/brand1.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand2.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand3.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand4.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand5.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand6.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand1.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand2.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand3.png",
//   },
//   {
//     imgUrl: "/assets/images/brands/brand4.png",
//   },

// ];

export const Brand = styled.div`
  padding: 4rem 0rem;

  .brandCard {
    padding: 0rem 2rem;

    @media only screen and (max-width: 600px) {
      padding: 0rem 0.5rem;
    }
  }
`;

export default AllBrands;
