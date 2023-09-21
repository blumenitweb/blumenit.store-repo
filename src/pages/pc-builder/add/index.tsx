import Box from "@component/Box";
import IconButton from "@component/buttons/IconButton";
import Card from "@component/Card";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import Hidden from "@component/hidden/Hidden";
import Icon from "@component/icon/Icon";
import NavbarLayout from "@component/layout/NavbarLayout";
import ProductFilterCard from "@component/products/ProductFilterCard";
// import Select from "@component/Select";
import Sidenav from "@component/sidenav/Sidenav";
import { Paragraph, SemiSpan } from "@component/Typography";
import React, { useEffect, useState } from "react";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import useWindowSize from "@hook/useWindowSize";
import PCPagination from "@component/pagination/PCPagination";
import PCproductCardList from "@component/pc-builder/PCproductCardList";
import { useSelector } from "react-redux";
import {
  selectedCate,
  selectPcbuilderItems,
  setProducts,
} from "@redux/reducers/pcBuilderReducer";
import { useDispatch } from "react-redux";

const ProductSearchResult = ({
  categoriesData,
  id,
  type,
  page,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { products } = useSelector(selectPcbuilderItems);
  var pagecount = products?.count / 20;
  const [filterOption, setFilterOption] = useState<any>([]);
  const selectedCateData = useSelector(selectedCate);
  const width = useWindowSize();
  const isTablet = width < 1025;
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`${API_BASE_URL}/filtering-attributes/${id}/sub_category/`)
      .then((res) => res.json())
      .then((data) => {
        if (data.msg) {
          setFilterOption(null);
        } else {
          setFilterOption(data);
        }
      });
    if (categoriesData) {
      dispatch(setProducts(categoriesData));
    }
  }, [id, categoriesData]);

  return (
    <Box pt="20px">
      {/* <ToastContainer containerId="akk" draggable={false} /> */}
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
          {selectedCateData?.title}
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
          </Box>

          <Paragraph color="text.muted" mr="1rem">
               Sort By :
          </Paragraph>
          <Box flex="1 1 0" mr="1.75rem" minWidth="150px">
            <Select
              placeholder="   Sort By "
              defaultValue={sortOptions[0]}
              options={sortOptions}
            />
          </Box> */}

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
              <ProductFilterCard
                // id={id}
                // type={type}
                // page={page}
                filterOption={filterOption}
                titleData={selectedCateData}
              />
            </Sidenav>
          )}
        </FlexBox>
      </FlexBox>

      <Grid container spacing={6}>
        <Hidden as={Grid} item lg={3} xs={12} down={1024}>
          <ProductFilterCard
            // id={id}
            // type={type}
            // page={page}
            filterOption={filterOption}
            titleData={selectedCateData}
          />
        </Hidden>

        <Grid item lg={9} xs={12}>
          <PCproductCardList title={selectedCateData} />
          <FlexBox
            flexWrap="wrap"
            justifyContent="space-between"
            alignItems="center"
            mt="32px"
          >
            <SemiSpan>
              Showing {products?.results?.length} of{" "}
              {products?.count} Products
            </SemiSpan>
            <PCPagination
              pageCount={pagecount}
              categoriesData={categoriesData}
              id={id}
              type={type}
              page3={page}
            />
          </FlexBox>
        </Grid>
      </Grid>
    </Box>
  );
};

// const sortOptions = [
//   { label: "Relevance", value: "Relevance" },
//   { label: "Date", value: "Date" },
//   { label: "Price Low to High", value: "Price Low to High" },
//   { label: "Price High to Low", value: "Price High to Low" },
// ];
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

  const [cateGoriesRes] = await Promise.all([
    fetch(
      `${API_BASE_URL}/${
        type === "cate" || type === "category"
          ? `/product-list-by-category/${id}/20/?page=${page}`
          : type === "sub_category" || type === "sub"
          ? `product-list-by-sub-category/${id}/20/?page=${page}`
          : type === "child" || type === "sub_sub_category"
          ? `product-list-by-sub-sub-category/${id}/20/?page=${page}`
          : "product-list/"
      }`
    ),

    // fetch(
    //   `${API_BASE_URL}${
    //     type === "cate"
    //       ? `/only-title/?id=${id}&type=category`
    //       : type === "sub"
    //       ? `/only-title/?id=${id}&type=sub_category`
    //       : type === "child"
    //       ? `/only-title/?id=${id}&type=sub_sub_category`
    //       : "/only-title/?id=1&type=category"
    //   }`
    // ),
  ]);

  const categoriesData = await cateGoriesRes.json();
  // const titleData = await title.json();

  if (cateGoriesRes.status !== 200) {
    return {
      notFound: true,
    };
  }

  // if (title.status !== 200) {
  //   return {
  //     notFound: true,
  //   };
  // }

  return {
    props: { categoriesData, id, type, page }, // will be passed to the page component as props
  };
};
