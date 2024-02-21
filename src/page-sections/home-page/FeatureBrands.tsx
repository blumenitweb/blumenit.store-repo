import { FC } from "react";
import Box from "@component/Box";
import Image from "@component/Image";
import FlexBox from "@component/FlexBox";
import { H2 } from "@component/Typography";
import Container from "@component/Container";
import { Carousel } from "@component/new-home-page/carousel";
import useVisibleSlide from "@hook/useVisibleSlide";
import { BrandList } from "@models/apiProps";

// ==========================================================
type Props = { brands: BrandList[] };
// ==========================================================

const FeatureBrands: FC<Props> = ({ brands }) => {
  const { visibleSlides } = useVisibleSlide({
    initialSlide: 6,
    md: 4,
    sm: 2,
    xs: 1,
  });

  return (
    <>
      <FlexBox
        justifyContent="space-between"
        flexDirection="column"
        marginBottom={"1rem"}
      >
        <h2
          style={{
            lineHeight: "1px",
            fontSize: "25px",
            fontFamily: "montserrat",
            fontWeight: "bold",
          }}
          className="featureHEader"
        >
          Featured Brands
        </h2>
      </FlexBox>
      <Box padding="0 2rem" bg="white" shadow={4} borderRadius={5.6}>
        <Carousel
          autoPlay
          showArrow={true}
          totalSlides={brands.length}
          visibleSlides={visibleSlides}
        >
          {brands.map((item) => (
            <FlexBox
              key={item.id}
              height="100%"
              margin="auto"
              maxWidth={200}
              alignItems="center"
              justifyContent="center"
              backgroundColor="#FBFBFF"
              px={20}
              py={10}
            >
              <Image
                src={item?.logo}
                alt="brand"
                width="100%"
                // style={{ filter: "grayscale(1)" }}
              />
            </FlexBox>
          ))}
        </Carousel>
      </Box>
    </>
  );
};

export default FeatureBrands;
