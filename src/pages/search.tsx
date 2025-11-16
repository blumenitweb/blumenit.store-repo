import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
// import Hidden from "@component/hidden/Hidden";
import NavbarLayout from "@component/layout/NavbarLayout";
// import Sidenav from "@component/sidenav/Sidenav";
import { SemiSpan } from "@component/Typography";
import React from "react";
// import { ToastContainer } from "react-toastify";

import type {
  GetServerSideProps,
  InferGetServerSidePropsType,
} from "next";
import { API_BASE_URL } from "pages/api/hello";
// import useWindowSize from "@hook/useWindowSize";
import SearchPagination from "@component/pagination/SearchPagination";
import SearchProductCard1List from "@component/products/SearchProductCardList1";

const SearchResult = ({
  searchData,
  page,
  search,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  var pagecount = (searchData.count / 20);




  return (
    <Box pt="20px">
      {/* <ToastContainer containerId="cuponmessage" draggable={false} /> */}
      <Grid container spacing={6}>
        {searchData?.results && searchData?.results.length > 0 ? (
          <Grid item lg={12} xs={12}>
          <SearchProductCard1List categoriesData={searchData.results} />
          <FlexBox
            flexWrap="wrap"
            justifyContent="space-between"
            alignItems="center"
            mt="32px"
          >
            <SemiSpan>Showing {searchData.results.length} of {searchData.count} Products</SemiSpan>
            <SearchPagination pageCount={pagecount} searchData={searchData} page3={page} search={search} />
          </FlexBox>
        </Grid>
        ) : (
          <Grid item lg={12} xs={12}>
            <span style={{
              fontSize: "20px",
              textAlign: "center",
              display: "block",
              width: "100%",
              paddingTop: "120px",
              paddingBottom: "120px",
              marginTop: "20px",
              marginBottom: "20px",
         
            }}>There are no products matching your search criteria.</span>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};


SearchResult.layout = NavbarLayout;

export default SearchResult;


export const getServerSideProps: GetServerSideProps = async (context) => {
  const { search, page } = context.query;

  const [searchRes] = await Promise.all([
    fetch(`${API_BASE_URL}/search-product/?search=${search}&page=${page}&page_size=20`),

  ]);

  const searchData = await searchRes.json();

  if (searchRes.status !== 200) {
    return {
      notFound: true,
    };
  }

  return {
    props: { searchData, page, search }, // will be passed to the page component as props
  };
};