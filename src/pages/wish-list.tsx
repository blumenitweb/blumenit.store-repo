 import React from "react";
// import Button from "../components/buttons/Button";
// import FlexBox from "../components/FlexBox";
import Grid from "../components/grid/Grid";
import DashboardLayout from "../components/layout/CustomerDashboardLayout";
// import DashboardPageHeader from "../components/layout/DashboardPageHeader";
// import Pagination from "../components/pagination/Pagination";
import WishlistCard from "../components/product-cards/WishlistCard";
import { wishlistState } from "@redux/reducers/productReducer";
import { useAppSelector } from "@redux/hooks";

const WishList = () => {
  const wishList =useAppSelector(wishlistState);


  return (
    <main>
      <link rel="stylesheet" type="text/css" href="/css/style.css" />

      <div>
      {/* <ToastContainer containerId="aj" draggable={false} /> */}
        {/* <DashboardPageHeader
          title="My Wish List"
          iconName="heart_filled"
          button={
            <Button color="primary" bg="primary.light" px="2rem">
              Add All to Cart
            </Button>
          }
        /> */}

        {wishList?.length > 0 ? (
          <Grid container spacing={6}>
          {wishList.map((item) => (
            <Grid item lg={4} sm={6} xs={12} key={item.id}>
              <WishlistCard {...item}/>
            </Grid>
          ))}
        </Grid>
        ) : (
          <div className="no-wishlist">
            <div className="no-wishlist__icon">
              <i className="fas fa-heart"></i>
            </div>
            <div className="no-wishlist__text">
              <h3>There are no products in your wishlist.</h3>
              <p>Click on the heart icon to add products to your wishlist.</p>
            </div>
          </div>
        )}

        {/* <FlexBox justifyContent="center" mt="2.5rem">
          <Pagination
            pageCount={5}
            onChange={(data) => {
              console.log(data.selected);
            }}
          />
        </FlexBox> */}
      </div>
    </main>
  );
};

WishList.layout = DashboardLayout;

export default WishList;
