import { FC } from "react";
import styled from "styled-components";
import Box from "@component/Box";
import Container from "@component/Container";
import { Carousel } from "@component/new-home-page/carousel";
import { CarouselCard2 } from "@component/new-home-page/carousel-cards";
import { MainCarouselItem } from "@models/market-2.model";
import { deviceSize } from "@utils/constants";
// styled component
const StyledBox = styled(Box)({
  overflow: "hidden",

  "& .carousel__dot-group": {
    mt: 0,
    left: 0,
    right: 0,
    bottom: 10,
    position: "absolute",
    "& div": {
      borderColor: "#fff",
      "::after": { backgroundColor: "#fff" },
    },
  },
});
const CardWrapper = styled(Box)({
  gap: "1.25rem",
  height: "100%",
  display: "flex",
  alignItems: "center",
  // flexDirection: "column",
  [`@media(max-width: ${deviceSize.md}px)`]: {
    flexDirection: "row",
  },
  [`@media(max-width: ${deviceSize.xs}px)`]: {
    flexDirection: "column",
    width: "100%",
  },
});

// ======================================================
type Props = { carouselData: MainCarouselItem[] };
// ======================================================

const HomeSlider: FC<Props> = ({ carouselData }) => {
  return (
    // <Container>
    <>
      <StyledBox className="home-desktop-view">
        <Carousel
            spacing="0px"
            totalSlides={5}
            infinite={true}
            showDots={true}
            autoPlay={false}
            visibleSlides={1}
            showArrow={false}
        >
          <CarouselCard2
              mode="dark"
              title="Banner 1"
              bgImage={"/home-banner/banner-1.png"}
              subTitle="Banner 1"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 2"
              bgImage={"/home-banner/banner-2.png"}
              subTitle="Banner 2"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 3"
              bgImage={"/home-banner/banner-3.png"}
              subTitle="Banner 3"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 4"
              bgImage={"/home-banner/banner-4.jpg"}
              subTitle="Banner 4"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 5"
              bgImage={"/home-banner/banner-5.jpg"}
              subTitle="Banner 5"
          />
          {/*{carouselData.map((item, index) => (
          <CarouselCard2
            key={index}
            mode="dark"
            title={item.bold_text}
            bgImage={item.image}
            // bgImage={"/blumen-banner.jpg"}

            // category={item.category}
            // discount={item.discount}
            subTitle={item.small_text}
          />
        ))}*/}
        </Carousel>
      </StyledBox>
      <StyledBox className="mobile-desktop-view">
        <Carousel
            spacing="0px"
            totalSlides={4}
            infinite={true}
            showDots={true}
            autoPlay={false}
            visibleSlides={1}
            showArrow={false}
        >
          <CarouselCard2
              mode="dark"
              title="Ramadan Banner"
              bgImage={"/home-banner/m-banner-ramadan.png"}
              subTitle="Ramadan Banner"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 1"
              bgImage={"/home-banner/m-banner-1.png"}
              subTitle="Banner 1"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 2"
              bgImage={"/home-banner/m-banner-2.png"}
              subTitle="Banner 2"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 3"
              bgImage={"/home-banner/m-banner-3.jpg"}
              subTitle="Banner 3"
          />
          <CarouselCard2
              mode="dark"
              title="Banner 3"
              bgImage={"/home-banner/m-banner-4.jpg"}
              subTitle="Banner 3"
          />
          {/*{carouselData.map((item, index) => (
          <CarouselCard2
            key={index}
            mode="dark"
            title={item.bold_text}
            bgImage={item.image}
            // bgImage={"/blumen-banner.jpg"}

            // category={item.category}
            // discount={item.discount}
            subTitle={item.small_text}
          />
        ))}*/}
        </Carousel>
      </StyledBox>
    </>
    // </Container>
  );
};

export default HomeSlider;
