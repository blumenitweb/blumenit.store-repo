import Box from "@component/Box";
import Grid from "@component/grid/Grid";
import Header from "@component/header/Header";
// import MobileCategoryImageBox from "@component/mobile-category-nav/MobileCategoryImageBox";
import { MobileCategoryNavStyle } from "@component/mobile-category-nav/MobileCategoryNavStyle";
import MobileNavigationBar from "@component/mobile-navigation/MobileNavigationBar";
// import Typography from "@component/Typography";
import Link from "next/link";
import React, { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { useAppSelector } from "@redux/hooks";
// import { selectCategoryList, storeCategoryList } from "@redux/reducers/categoryReducer";
// import { CategoriesProps } from "@redux/types/apiProps";
// import { API_BASE_URL } from "./api/hello";

const MobileCategoryNav = () => {

  // const callApis = async () => {
  //   try {
  //     const [resCate] = await Promise.all([
  //       fetch(`${API_BASE_URL}/store-category-list/`),
  //     ]);

  //     const dataCate: CategoriesProps[] = await resCate.json();
  //     dispatch(storeCategoryList(dataCate));
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   callApis();
  // }, []);

  // const categoryList = useAppSelector(selectCategoryList);
  // const dispatch = useDispatch();

  return (
    <MobileCategoryNavStyle>
      <Header className="header" />
      {/* <Box className="container">
        <Typography fontWeight="600" fontSize="15px" mb="1rem">
          Categories
        </Typography>
        <Box mb="2rem"> */}
          {/* <Grid container spacing={3}>
            {categoryList?.map((item, ind) => (
              <Grid item lg={1} md={2} sm={3} xs={4} key={ind}>
                <Link href={`/category/${item?.slug}?page=1`}>
                  <a>
                    <MobileCategoryImageBox {...item} />
                  </a>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box> */}
      <MobileNavigationBar />
    </MobileCategoryNavStyle>
  );
};

export default MobileCategoryNav;
