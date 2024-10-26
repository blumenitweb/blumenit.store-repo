import { FC, useEffect, useState } from "react";

import styled from "styled-components";
import Box from "@component/Box";
import FlexBox from "@component/FlexBox";

import Container from "@component/Container";
import Typography, { H1, H2 } from "@component/Typography";
import ProductCard19 from "@component/product-cards/ProductCard19";
import { Carousel, CarouselWrapper } from "@component/new-home-page/carousel";
import { deviceSize } from "@utils/constants";
import useVisibleSlide from "@hook/useVisibleSlide";

import { SingleProductProps } from "@models/apiProps";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { selectCategoryList } from "@redux/reducers/categoryReducer";
import {
  changePopularProducts,
  getselectedPopularProduct,
} from "@redux/reducers/homeReducer";
import useWindowSize from "@hook/useWindowSize";
import { CategoriesProps } from "@redux/types/apiProps";
import { Category, CategoryItem } from "@component/home-1/PopularProducts";

// styled component
const ButtonsWrapper = styled(FlexBox)({
  gap: "15px ",
  flexWrap: "wrap",
  //   "& button": { flexGrow: 1 },
  [`@media (max-width: ${deviceSize.md}px)`]: { marginTop: "1rem" },
});

// ======================================================================
type Section10Props = { products: SingleProductProps[] };
// ======================================================================

const PopularProducts: FC<Section10Props> = ({ products }) => {
  const dispatch = useDispatch();
  // const router = useRouter();
  const [data, setData] = useState(products);
  const [sliderProducts, setSliderProducts] = useState(products);
  const getCategories = useSelector(selectCategoryList);
  const selected = useSelector(getselectedPopularProduct);
  const [visibleSlides, setVisibleSlides] = useState(6);
  const width = useWindowSize();
  const slicegetCategories = getCategories?.slice(0, 8);

  useEffect(() => {
    if (width < 500) setVisibleSlides(2);
    else if (width < 650) setVisibleSlides(2);
    else if (width < 950) setVisibleSlides(4);
    else setVisibleSlides(6);
  }, [width]);

  const handleChangePopoularProduct = (item: CategoriesProps) => {
    dispatch(changePopularProducts(item.id));
    console.log("hello", item.id);

    // router.push(`category?id=${item.id}&type=cate&page=1`);
    if (item.id == 18) {
      // console.log(item.id, "and,", item);
      setSliderProducts(products);
      console.log(sliderProducts);
    } else {
      const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(item.title.toLowerCase())
      );
      setSliderProducts(filteredProducts);
    }
  };

  return (
    <div>
      <FlexBox
        justifyContent="space-between"
        flexWrap="wrap"
        marginBottom={"1.5rem"}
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
            Popular Products
          </h2>
          {/* <Paragraph>
            All our new arrivals in a exclusive brand selection
          </Paragraph> */}
        </Box>

        <ButtonsWrapper>
          <Typography>
            <CategoryItem className="home-popular-products">
              <Category
                {...(selected === 0 && { style: { border: "1px solid #F73F00", backgroundColor: "#F73F00", color: "#fff" } })}
                onClick={() => dispatch(changePopularProducts(0))}
                className="common-link"
              >
                All
              </Category>

              {slicegetCategories?.slice(0.5).map((i) => (
                <Category
                  {...(selected === i.id && { style: { border: "1px solid #F73F00", backgroundColor: "#F73F00", color: "#fff" } })}
                  key={i.id.toString()}
                  onClick={() => handleChangePopoularProduct(i)}
                  className="common-link"
                >
                  {i.title}
                </Category>
              ))}
            </CategoryItem>
          </Typography>
        </ButtonsWrapper>
      </FlexBox>

      {products?.length > 0 ? (
        <CarouselWrapper color="dark">
          <Carousel totalSlides={products.length} visibleSlides={visibleSlides}>
            {products.map((product) => (
              <ProductCard19 {...product} />
            ))}
          </Carousel>
        </CarouselWrapper>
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
    </div>
  );
};

export default PopularProducts;
