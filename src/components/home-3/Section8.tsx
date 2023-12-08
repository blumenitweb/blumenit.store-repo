import Box from "@component/Box";
import Carousel from "@component/carousel/Carousel";
import CategorySectionCreator from "@component/CategorySectionCreator";
import ProductCard1 from "@component/product-cards/ProductCard1";
import ProductCard19 from "@component/product-cards/ProductCard19";
import useWindowSize from "@hook/useWindowSize";
import React, { useEffect, useState } from "react";

export interface Section8Props {}

const Section8: React.FC<Section8Props> = () => {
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
  const [visibleSlides, setVisibleSlides] = useState(4);
  const width = useWindowSize();

  useEffect(() => {
    if (width < 500) setVisibleSlides(1);
    else if (width < 650) setVisibleSlides(2);
    else if (width < 950) setVisibleSlides(3);
    else setVisibleSlides(4);
  }, [width]);

  return (
    <CategorySectionCreator title="Most Viewed">
      <Box my="-0.25rem">
        <Carousel
          totalSlides={10}
          visibleSlides={visibleSlides}
          arrowButtonColor="inherit"
        >
          {productDatabase.slice(281, 291).map((item) => (
            <Box py="0.25rem" key={item.id}>
              <ProductCard19 {...item} />
            </Box>
          ))}
        </Carousel>
      </Box>
    </CategorySectionCreator>
  );
};

export default Section8;
