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
            autoPlay={true}
            visibleSlides={1}
            showArrow={false}
        >
          <CarouselCard2
              mode="dark"
              title="Ramadan Banner"
              bgImage={"/home-banner/ramadan-banner.png"}
              subTitle="Ramadan Banner"
          />
          <CarouselCard2
              mode="dark"
              title="Intel"
              bgImage={"/home-banner/intel-banner.png"}
              subTitle="Intel"
          />
          <CarouselCard2
              mode="dark"
              title="AMD"
              bgImage={"/home-banner/amd-banner.png"}
              subTitle="AMD"
          />
          <CarouselCard2
              mode="dark"
              title="SSD"
              bgImage={"/home-banner/ssd-banner.png"}
              subTitle="SSD"
          />
          <CarouselCard2
              mode="dark"
              title="Networking"
              bgImage={"/home-banner/networking-banner.jpg"}
              subTitle="Networking"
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
            totalSlides={5}
            infinite={true}
            showDots={true}
            autoPlay={true}
            visibleSlides={1}
            showArrow={false}
        >
          <CarouselCard2
              mode="dark"
              title="Ramadan Banner"
              bgImage={"/home-banner/m-ramadan-banner.png"}
              subTitle="Ramadan Banner"
          />
          <CarouselCard2
              mode="dark"
              title="Intel"
              bgImage={"/home-banner/m-intel-banner.png"}
              subTitle="Intel"
          />
          <CarouselCard2
              mode="dark"
              title="AMD"
              bgImage={"/home-banner/m-amd-banner.png"}
              subTitle="AMD"
          />
          <CarouselCard2
              mode="dark"
              title="SSD"
              bgImage={"/home-banner/m-ssd-banner.png"}
              subTitle="SSD"
          />
          <CarouselCard2
              mode="dark"
              title="Networking"
              bgImage={"/home-banner/m-networking-banner.jpg"}
              subTitle="Networking"
          />
        </Carousel>
      </StyledBox>
    </>
    // </Container>
  );
};

export default HomeSlider;
