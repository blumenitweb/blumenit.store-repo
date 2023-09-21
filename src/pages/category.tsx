import Box from "@component/Box";
import IconButton from "@component/buttons/IconButton";
import Card from "@component/Card";
// import CarouselCard1 from "@component/carousel-cards/CarouselCard1";
 import Carousel from "@component/carousel/Carousel";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import Hidden from "@component/hidden/Hidden";
import Icon from "@component/icon/Icon";
import NavbarLayout from "@component/layout/NavbarLayout";
import ProductCard1List from "@component/products/ProductCard1List";
import ProductCard9List from "@component/products/ProductCard9List";
// import ProductFilterCard from "@component/products/ProductFilterCard";
// import Select from "@component/Select";
import Sidenav from "@component/sidenav/Sidenav";
import { Paragraph, SemiSpan } from "@component/Typography";
import React, { useCallback, useState, useEffect } from "react";

import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import useWindowSize from "@hook/useWindowSize";
import Pagination from "@component/pagination/Pagination";
// import { CategoryProductListProps } from "@redux/types/apiProps";
import { useDispatch } from "react-redux";

import ProductFilterCardCat from "@component/products/ProductFilterCardCat";
import { useSelector } from "react-redux";
// import { HomeApiProps } from "@redux/types/apiProps";
import Spinner from "@component/Spinner";
import {
  selectFilteredProducts,
  setFilteredProducts,
} from "@redux/reducers/filteredProducts";
import {
  setCatSelected,
  setSortBy,
  restoreFiltering,
  selectCategoryItems,
} from "@redux/reducers/categoryReducer";
import { CenteredDiv } from "@component/home-1/Section1";
import { useRouter } from "next/dist/client/router";
import Typography from "@component/Typography";
import { StyledCarouselCard1CAT } from "@component/carousel-cards/CarouselCardStyle";

const ProductSearchResult = ({
  categoriesData,
  id,
  type,
  page,
  titleData,
 }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const [filterOption, setFilterOption] = useState<any>([]);
  const dispatch = useDispatch();
  const { filteredProducts, count, loading } = useSelector(
    selectFilteredProducts
  );
  const { sortBy } = useSelector(selectCategoryItems);
  const { query } = useRouter();
  const [filterStart, setFilterStart] = useState(false);

  // const { prices, ids } = useSelector(selectCategoryItems);

  useEffect(() => {
    dispatch(setCatSelected(titleData && titleData));

    // if (
    //   categoriesData &&
    //   ids === null &&
    //   prices[0] === 0 &&
    //   prices[1] === 100000
    // ) {
    //   dispatch(setFilteredProducts(categoriesData));
    // }
  }, [titleData, categoriesData]);

  useEffect(() => {
    dispatch(setFilteredProducts(categoriesData));
    if (type === "cate" || type === "category") {
      fetch(`${API_BASE_URL}/filtering-attributes/${id}/category/`)
        .then((res) => res.json())
        .then((data) => {
          if (data.msg) {
            setFilterOption(null);
          } else {
            setFilterOption(data);
          }
        });
    } else if (type === "sub" || type === "sub_category") {
      fetch(`${API_BASE_URL}/filtering-attributes/${id}/sub_category/`)
        .then((res) => res.json())
        .then((data) => {
          if (data.msg) {
            setFilterOption(null);
          } else {
            setFilterOption(data);
          }
        });
    } else if (type === "child" || type === "sub_sub_category") {
      fetch(`${API_BASE_URL}/filtering-attributes/${id}/sub_sub_category/`)
        .then((res) => res.json())
        .then((data) => {
          if (data.msg) {
            setFilterOption(null);
          } else {
            setFilterOption(data);
          }
        });
    }
  }, [query]);

  useEffect(() => {
    dispatch(restoreFiltering());
  }, [id, type]);

  const [view, setView] = useState("grid");
  const width = useWindowSize();
  const isTablet = width < 1025;

  const toggleView = useCallback(
    (v) => () => {
      setView(v);
    },
    []
  );
  var pagecount = count && count / 20;


  return (
    <Box mt="-48px">
      {/* <ToastContainer containerId="g" draggable={false} /> */}
      {titleData?.category_banner_data && (
        <Carousel
          totalSlides={titleData?.category_banner_data?.length}
          visibleSlides={1}
          infinite={true}
          autoPlay={true}
          showDots={true}
          showArrow={false}
          spacing="0px"
        >
          {titleData?.category_banner_data?.map((item: any, ind: any) => (
             <StyledCarouselCard1CAT key={ind}>
             <div
             
             className="image-holder"
             style={{
               backgroundImage: `url(${item?.file && item?.file})`,
                // width: "100%",
               // height: "320px",
               // backgroundRepeat: "no-repeat",
               // backgroundSize: "cover",
               // backgroundPosition: "center",
             }}
             >
               <div>
               {/* <h1 className="title">{item?.item?.bold_text && item?.item?.bold_text}</h1> */}
               <Typography color="white" mb="1.35rem" ml="30px">
               {/* {item?.item?.small_text && item?.item?.small_text} */}
               </Typography>
               {/* <Button
                 className="button-link"
                 variant="contained"
                 color="primary"
                 p="1rem 1.5rem"
               >
                 Visit Collections
               </Button> */}
             </div>
       
             </div>
             
       
             {/* <div className="image-holder">
               <img
                 src="/assets/images/Header_poster.png"
                 alt="apple-watch-1"
               />
             </div> */}
           </StyledCarouselCard1CAT>
          ))}
        </Carousel>
      )}
      <FlexBox
        p="1.25rem"
        flexWrap="wrap"
        justifyContent="space-between"
        alignItems="center"
        mb="55px"
        elevation={5}
        as={Card}
      >
        <Paragraph fontSize={25} fontWeight={500}>
          {titleData.title}
        </Paragraph>
        <FlexBox alignItems="center" flexWrap="wrap">
          {/* <Paragraph color="text.muted" mr="1rem">
            Show:
          </Paragraph>
          <Box flex="1 1 0" mr="1.75rem" minWidth="150px">
            <Select
              placeholder="20"
              defaultValue={showOptions[0]}
              options={showOptions}
            />
          </Box> */}

          <Paragraph color="text.muted" mr="1rem">
               Sort By :
          </Paragraph>
          <Box flex="1 1 0" mr="1.75rem" minWidth="150px">
            {/* <Select
              placeholder="   Sort By "
              defaultValue={0}
              options={sortOptions}
              value={0}
              onChange={(e) => {
                setSort(e.target.value)
              }}
            /> */}
            <select
              style={{
                width: "100%",
                height: "40.5px",
                border: "1px solid #e5e5e5",
                borderRadius: "5px",
                padding: "0 10px",
                fontSize: "14px",
                color: "#666666",
                outline: "none",
              }}
              value={sortBy}
              onChange={(e) => {
                setFilterStart(true);
                dispatch(setSortBy(e.target.value));
              }}
            >
              <option value={0}>Select....</option>
              {sortOptions.map((country) => (
                <option key={country.value} value={country.value}>
                  {country.label}
                </option>
              ))}
            </select>
          </Box>

          <Paragraph color="text.muted" mr="0.5rem">
            View:
          </Paragraph>
          <IconButton size="small" onClick={toggleView("grid")}>
            <Icon
              variant="small"
              defaultcolor="auto"
              color={view === "grid" ? "primary" : "inherit"}
            >
              grid
            </Icon>
          </IconButton>
          <IconButton size="small" onClick={toggleView("list")}>
            <Icon
              variant="small"
              defaultcolor="auto"
              color={view === "list" ? "primary" : "inherit"}
            >
              menu
            </Icon>
          </IconButton>

          {isTablet && (
            <Sidenav
              position="left"
              scroll={true}
              handle={
                <IconButton size="small">
                  <Icon>options</Icon>
                </IconButton>
              }
            >
              <ProductFilterCardCat
                filterStart={filterStart}
                setFilterStart={setFilterStart}
                filterOption={filterOption}
                titleData={titleData}
              />
            </Sidenav>
          )}
        </FlexBox>
      </FlexBox>

      <Grid container spacing={6}>
        <Hidden as={Grid} item lg={3} xs={12} down={1024}>
          <ProductFilterCardCat
            filterStart={filterStart}
            setFilterStart={setFilterStart}
            filterOption={filterOption}
            titleData={titleData}
          />
        </Hidden>
        {loading ? (
          <CenteredDiv>
            <Spinner />
          </CenteredDiv>
        ) : (
          <Grid item lg={9} xs={12}>
            {view === "grid" ? (
              <ProductCard1List title={titleData} />
            ) : (
              <ProductCard9List title={titleData} />
            )}
            <FlexBox
              flexWrap="wrap"
              justifyContent="space-between"
              alignItems="center"
              mt="32px"
            >
              <SemiSpan>
                Showing {filteredProducts?.length} of {count} Products
              </SemiSpan>
              <Pagination
                pageCount={pagecount}
                categoriesData={filteredProducts && filteredProducts}
                id={id}
                type={type}
                page3={page}
              />
            </FlexBox>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

const sortOptions = [
  // { label: "Relevance", value: "Relevance" },
  // { label: "Date", value: "Date" },
  { label: "Price Low to High", value: 1 },
  { label: "Price High to Low", value: 2 },
];
// const showOptions = [
//   { label: "20", value: "20" },
//   { label: "15", value: "15" },
//   { label: "10", value: "10" },
//   { label: "5", value: "5" },
// ];

ProductSearchResult.layout = NavbarLayout;

export default ProductSearchResult;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id, type, page } = context.query;

  const [cateGoriesRes, title] = await Promise.all([
    // fetch(`${API_BASE_URL}/mega-menu-data/`),
    fetch(
      `${API_BASE_URL}/${
        type === "cate" || type === "category"
          ? `/product-list-by-category/${id}/20/?page=${page}`
          : type === "sub" || type === "sub_category"
          ? `product-list-by-sub-category/${id}/20/?page=${page}`
          : type === "child" || type === "sub_sub_category"
          ? `product-list-by-sub-sub-category/${id}/20/?page=${page}`
          : "product-list/"
      }`
    ),
    fetch(
      `${API_BASE_URL}/${
        type === "cate" || type === "category"
          ? `/only-title/?id=${id}&type=category`
          : type === "sub" || type === "sub_category"
          ? `/only-title/?id=${id}&type=sub_category`
          : type === "child" || type === "sub_sub_category"
          ? `/only-title/?id=${id}&type=sub_sub_category`
          : "/only-title/?id=1&type=category"
      }`
    ),
  ]);

  const categoriesData = await cateGoriesRes.json();
  const titleData = await title.json();
  // const res = await fetch(`${API_BASE_URL}/home-data/`);
  // const data: HomeApiProps = await res.json();

  if (cateGoriesRes.status !== 200) {
    return {
      notFound: true,
    };
  }
  if (title.status !== 200) {
    return {
      notFound: true,
    };
  }

  return {
    props: { categoriesData, id, type, page, titleData }, // will be passed to the page component as props
  };
};
