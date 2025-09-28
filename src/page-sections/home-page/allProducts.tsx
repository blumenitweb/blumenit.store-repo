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
import Link from "next/link";

import { SingleProductProps } from "@models/apiProps";

// styled component
const ButtonsWrapper = styled(FlexBox)({
    gap: "1rem",
    flexWrap: "wrap",
    "& button": { flexGrow: 1 },
    [`@media (max-width: ${deviceSize.md}px)`]: { marginTop: "1rem" },
});

// Styled component for grid
const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr); /* ✅ Exactly 6 columns */
  gap: 1rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, 1fr); /* tablet */
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr); /* mobile */
  }
`;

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
                <Box display="flex" alignItems="center" gap="1rem">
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

                    {/* ✅ See More link */}
                    {/*{products.length > 6 && (
                        <Link href="/more-details" passHref>
                            <a
                                style={{
                                    fontSize: "14px",
                                    color: "#0070f3",
                                    textDecoration: "underline",
                                    cursor: "pointer",
                                    fontFamily: "montserrat",
                                }}
                            >
                                See More
                            </a>
                        </Link>
                    )}*/}
                </Box>

                <Paragraph>{subtitle}</Paragraph>
            </FlexBox>

            {/*<ProductsGrid>
                {products.map((product) => (
                    <ProductCard19 key={product.id} {...product} />
                ))}
            </ProductsGrid>*/}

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
