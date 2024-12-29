import { FC, useState } from "react";

import styled from "styled-components";
import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import { Button } from "@component/new-home-page/buttons";
import Container from "@component/Container";
import { H2, Paragraph } from "@component/Typography";
import ProductCard19 from "@component/product-cards/ProductCard19";
import { Carousel, CarouselWrapper } from "@component/new-home-page/carousel";
import { deviceSize } from "@utils/constants";
import useVisibleSlide from "@hook/useVisibleSlide";

import { SingleProductProps } from "@models/apiProps";

// styled component
const ButtonsWrapper = styled(FlexBox)({
    gap: "1rem",
    flexWrap: "wrap",
    "& button": { flexGrow: 1 },
    [`@media (max-width: ${deviceSize.md}px)`]: { marginTop: "1rem" },
});

// ======================================================================
type Section10Props = {
    title: string;
    subtitle: string;
    products: SingleProductProps[];
};
// ======================================================================

const AllProducts: FC<Section10Props> = ({ title, subtitle, products }) => {
    const { visibleSlides } = useVisibleSlide();

    return (
        <>
            <FlexBox
                alignItems="center"
                justifyContent="space-between"
                flexWrap="wrap"
                mb="1.5rem"
                className="selected-products"
            >
                <Box>
                    <h2
                        style={{
                            lineHeight: "1px",
                            fontSize: "25px",
                            fontFamily: "montserrat",
                            fontWeight: "bold",
                        }}
                        className="featureHEader"
                    >
                        {title}

                    </h2>
                    <Paragraph>{subtitle}</Paragraph>
                </Box>
            </FlexBox>

            <CarouselWrapper color="dark">
                <Carousel totalSlides={products.length} visibleSlides={visibleSlides}>
                    {products.map((product) => (
                        <ProductCard19 {...product} />
                    ))}
                </Carousel>
            </CarouselWrapper>
        </>
    );
};

export default AllProducts;
