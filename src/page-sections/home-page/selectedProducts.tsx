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
type Section10Props = { products: SingleProductProps[] };
// ======================================================================

const SelectedProducts: FC<Section10Props> = ({ products }) => {
  const { visibleSlides } = useVisibleSlide();
  const [selected, setSelected] = useState("new");

  const handleSelected = (item: string) => () => setSelected(item);
  const activeColor = (item: string) => (item === selected ? "error" : "dark");

  const buttons = [
    { id: 1, title: "New Arrivals", type: "new" },
    { id: 2, title: "Best Seller", type: "best" },
    { id: 3, title: "Most Popular", type: "popular" },
    { id: 4, title: "View All", type: "view" },
  ];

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
            Selected Products
          </h2>
          <Paragraph>
            All our new arrivals in a exclusive brand selection
          </Paragraph>
        </Box>

        {/*<ButtonsWrapper>
          {buttons.map(({ id, title, type }) => (
            <Button
              key={id}
              variant="outlined"
              color={activeColor(type)}
              onClick={handleSelected(type)}
              className="tab-button"
            >
              {title}
            </Button>
          ))}
        </ButtonsWrapper>*/}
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

export default SelectedProducts;
