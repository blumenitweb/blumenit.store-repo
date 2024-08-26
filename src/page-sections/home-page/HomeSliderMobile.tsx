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

const HomeSliderMobile: FC<Props> = ({ carouselData }) => {
    return (
        // <Container>
        <>
            <StyledBox className="mobile-desktop-view">
                <Carousel
                    spacing="0px"
                    totalSlides={carouselData.length}
                    infinite={true}
                    showDots={true}
                    autoPlay={true}
                    visibleSlides={1}
                    showArrow={false}
                    interval={4000}
                >
                    {carouselData.map((item, index) => (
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
                    ))}
                </Carousel>
            </StyledBox>
        </>
        // </Container>
    );
};

export default HomeSliderMobile;
