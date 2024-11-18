import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import Box from "@component/Box";

import Icon from "@component/icon/Icon";
import FlexBox from "@component/FlexBox";

import { FC, useState, Fragment, useCallback } from "react";
import { IconButton } from "@component/new-home-page/buttons";
import { H3, H4, Paragraph } from "@component/Typography";

import { SingleProductProps } from "@models/apiProps";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCompare, addToWishlist } from "@redux/reducers/productReducer";
import { changeCartAmount } from "@redux/reducers/cartReducer";

const CardMainContainer = styled(Box)({
  backgroundColor: "white",
  borderRadius: "5px",
  boxShadow: "rgba(3, 0, 71, 0.09) 0px 1px 3px",
  padding: "4px 0px 15px 0px",
  transition: "all 250ms ease-in-out 0s",
  cursor: "pointer",
  ":hover": {
    boxShadow: "rgba(3, 0, 71, 0.09) 0px 8px 45px",
  },
});
// styled components
const CardBox = styled(Box)({
  borderRadius: "3px",
  // transition: "all 0.3s",
  backgroundColor: "white",
  padding: "0px 18px",
  // border: `1px solid ${theme.colors.gray[100]}`,
  ":hover": {
    // border: "1px solid #000",
    // "& .product-actions": { right: 5 },
    "& img": { transform: "scale(1.1)" },
  },
});

const CardMedia = styled(Box)({
  width: "100%",
  maxHeight: 300,
  cursor: "pointer",
  overflow: "hidden",
  position: "relative",
  "& img": { transition: "0.3s" },
});

const AddToCartButton = styled(IconButton)({
  top: 10,
  right: -40,
  position: "absolute",
  transition: "right 0.3s .1s",
  background: "transparent",
});

const FavouriteButton = styled(IconButton)({
  top: 45,
  right: -40,
  position: "absolute",
  background: "transparent",
  transition: "right 0.3s .2s",
});

// ==============================================================
type ProductCard19Props = {
  img: string;
  name: string;
  slug: string;
  price: number;
  reviews: number;
  images: string[];
  id: string | number;
};
// ==============================================================

const ProductCard19: FC<SingleProductProps> = (props) => {
  const {
    discount_amount,
    thumbnail,
    title,
    price,
    offer_discount_price,
    offer_discount_price_type,
    id,
    slug,
  } = props;

  const item = props;
  const [isFavorite, setIsFavorite] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleDialog = useCallback(() => {
    setOpen((open) => !open);
  }, []);
  const dispatch = useDispatch();
  const real_price =
    (offer_discount_price && offer_discount_price_type === "percentage") ||
    (offer_discount_price && offer_discount_price_type === "%")
      ? (price - (price * offer_discount_price) / 100).toFixed(2)
      : offer_discount_price && offer_discount_price_type === "flat"
      ? price - offer_discount_price
      : item.price?.toFixed(2);
  // handle favourite
  const handleFavorite = () => setIsFavorite((fav) => !fav);
  const handleCartAmountChange = (amount: number) => {
    dispatch(
      changeCartAmount({
        name: item?.title && item?.title,
        qty: amount && amount,
        price: real_price && real_price,
        real_price: item?.offer_discount_id ? item?.price : null,
        imgUrl: item?.thumbnail && item?.thumbnail,
        id: item?.id && item?.id,
        vat: item?.vat && item?.vat,
        total_quantity: item?.total_quantity && item?.total_quantity,
        product_warranty: null,
        offer_product: item?.offer_discount_id ? item?.offer_discount_id : null,
      })
    );
    toast(`Added to cart`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };
  // Calculate the discount amount
  const discountAmount = Number(real_price) - Number(discount_amount);

  // Calculate the percentage discount
  const percentDiscount = (discountAmount / Number(real_price)) * 100;
  const handleWishList = (amount: number) => {
    dispatch(
      addToWishlist({
        name: item?.title && item?.title,
        qty: amount && amount,
        price: item?.price && item?.price,
        imgUrl: item?.thumbnail && item?.thumbnail,
        availibility_upcoming_status:
          item?.availibility_upcoming_status &&
          item?.availibility_upcoming_status,

        id: item?.id && item?.id,
        slug: item?.slug && item?.slug,
        total_quantity: item?.total_quantity && item?.total_quantity,
        discount_type: item?.offer_discount_price_type
          ? item?.offer_discount_price_type
          : null,
        discount_amount: item?.offer_discount_price
          ? item?.offer_discount_price
          : null,
        is_new: item?.is_new ? item?.is_new : null,
      })
    );
    toast(`Added to wishlist`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const handleCompare = () => {
    dispatch(addToCompare(item && item?.id));
    toast(`Added to compare`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const router = useRouter();
  return (
      <Link href={`/product/${slug}`}>
        <a style={{ cursor: "pointer" }}
            className="card-hover">
          <Fragment>
            <CardMainContainer
                height="100%"
                shadow={5}
            >
              <FlexBox justifyContent="space-between" alignItems="center">
                {discount_amount ? (
                    <div
                        style={{
                          padding: "4px 12px",
                          background: "#F73F00",
                          borderRadius: "0px 28.363px 28.363px 0px",
                        }}
                    >
              <span
                  style={{ color: "white", fontSize: 10, fontWeight: "7000" }}
              >
                {discount_amount ? percentDiscount + "% OFF" : ""}
              </span>
                    </div>
                ) : (
                    <div
                        style={{
                          padding: "4px 12px",
                        }}
                    />
                )}
                <FlexBox alignItems="center">
                  <svg
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        handleWishList(Number(real_price));
                      }}
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 26 26"
                      fill="none"
                  >
                    <circle cx="13.0844" cy="12.9752" r="12.7632" fill="#F1F2F2" />
                    <path
                        d="M17.2816 6.83C15.8885 6.83 14.6673 7.45118 13.7499 8.62642C13.6276 8.78316 13.5185 8.93997 13.4219 9.09184C13.3252 8.93994 13.2162 8.78316 13.0938 8.62642C12.1765 7.45118 10.9553 6.83 9.5622 6.83C6.93056 6.83 5.04834 9.03352 5.04834 11.6776C5.04834 14.701 7.52629 17.5505 13.0829 20.9167C13.1871 20.9798 13.3045 21.0113 13.4219 21.0113C13.5393 21.0113 13.6567 20.9798 13.7608 20.9167C19.3175 17.5505 21.7954 14.7011 21.7954 11.6777C21.7954 9.03493 19.9148 6.83 17.2816 6.83ZM18.7586 15.4423C17.6018 16.7331 15.8536 18.0922 13.4219 19.5906C10.9901 18.0922 9.24198 16.7331 8.08516 15.4423C6.92208 14.1446 6.35671 12.9131 6.35671 11.6777C6.35671 9.77386 7.64329 8.13837 9.5622 8.13837C10.5394 8.13837 11.3727 8.56326 12.0388 9.40127C12.5714 10.0714 12.7958 10.7635 12.7974 10.7684C12.8826 11.0417 13.1356 11.2278 13.4219 11.2278C13.7082 11.2278 13.9612 11.0417 14.0464 10.7684C14.0485 10.7618 14.2662 10.0914 14.7813 9.43143C15.451 8.5734 16.2922 8.13834 17.2816 8.13834C19.2025 8.13834 20.4871 9.7754 20.4871 11.6776C20.4871 12.9131 19.9217 14.1445 18.7586 15.4423Z"
                        fill="black"
                    />
                  </svg>

                  <svg
                      onClick={() => {
                        handleCompare();
                      }}
                      style={{ marginLeft: 10, marginRight: 18, cursor: "pointer" }}
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 26 26"
                      fill="none"
                  >
                    <circle cx="13.0104" cy="12.9752" r="12.7632" fill="#F1F2F2" />
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M17.0229 7.06076C16.7152 7.36843 16.7152 7.86727 17.0229 8.17495L18.0415 9.19355H13.6407C11.9003 9.19355 10.4893 10.6045 10.4893 12.345V13.1328C10.4893 13.5679 10.842 13.9207 11.2771 13.9207C11.7123 13.9207 12.065 13.5679 12.065 13.1328V12.345C12.065 11.4747 12.7704 10.7693 13.6407 10.7693H18.0415L17.0229 11.7879C16.7152 12.0955 16.7152 12.5944 17.0229 12.902C17.3305 13.2097 17.8294 13.2097 18.137 12.902L20.5006 10.5385C20.8082 10.2308 20.8082 9.73199 20.5006 9.42431L18.137 7.06076C17.8294 6.75308 17.3305 6.75308 17.0229 7.06076ZM14.4285 12.345C13.9934 12.345 13.6407 12.6977 13.6407 13.1328V13.9207C13.6407 14.7909 12.9353 15.4964 12.065 15.4964H7.66422L8.68284 14.4777C8.99051 14.1701 8.99051 13.6712 8.68284 13.3636C8.37516 13.0559 7.87632 13.0559 7.56864 13.3636L5.20509 15.7271C4.89742 16.0348 4.89742 16.5336 5.20509 16.8413L7.56864 19.2049C7.87632 19.5125 8.37516 19.5125 8.68284 19.2049C8.99051 18.8972 8.99051 18.3983 8.68284 18.0907L7.66422 17.0721H12.065C13.8054 17.0721 15.2164 15.6611 15.2164 13.9207V13.1328C15.2164 12.6977 14.8637 12.345 14.4285 12.345Z"
                        fill="black"
                    />
                  </svg>
                </FlexBox>
              </FlexBox>
              <CardBox mt={"5px"} mb={"6px"}>
                <CardMedia>
                  <Link href={`/product/${slug}`}>
                    <Image
                        src={thumbnail}
                        width={300}
                        height={300}
                        alt="category"
                        objectFit="cover"
                        layout="responsive"
                        className="product-img"
                    />
                  </Link>

                  <AddToCartButton
                      className="product-actions"
                      // onClick={() =>}
                  >
                    <Icon size="18px">eye</Icon>
                  </AddToCartButton>

                  <FavouriteButton
                      style={{ cursor: "pointer" }}
                      className="product-actions"
                      onClick={() => {
                        handleFavorite();
                        handleWishList(Number(real_price));
                      }}
                  >
                    {isFavorite ? (
                        <Icon size="18px">heart-filled</Icon>
                    ) : (
                        <Icon size="18px">heart</Icon>
                    )}
                  </FavouriteButton>
                </CardMedia>
              </CardBox>
              <div style={{ height: "3px", backgroundColor: "#F6F6FF" }} />
              <CardBox>
                <Box p={2} className="p-title">
                  <Paragraph
                      height={"45px"}
                      fontSize={12}
                      overflow={"hidden"}
                      color={"black"}
                      textAlign={"left"}
                      fontWeight={"600"}
                      lineHeight={"normal"}
                  >
                    {title}
                  </Paragraph>

                  <FlexBox
                      justifyContent="space-between"
                      alignItems="center"
                      mb="1rem"
                      mt="15px"
                  >
                    <div>
                      <H4 fontWeight={500}>
                        AED <span style={{ fontWeight: "bold" }}>{real_price}</span>
                      </H4>

                      {real_price === item.price?.toFixed(2) ? null : (
                          <H3
                              style={{
                                color: "#B7B7B7",
                                fontSize: 11.35,
                                fontWeight: "700",
                                textDecoration: "line-through",
                                wordWrap: "break-word",
                              }}
                          >
                            AED {item.price?.toFixed(2)}
                          </H3>
                      )}
                    </div>
                    {item.is_new ? (
                        <button
                            style={{
                              backgroundColor: "#1E99F8",
                              color: "#FFFFFF",
                              borderRadius: "5px",
                              padding: "6px 10px",
                              fontSize: "9px",
                              fontWeight: "600",
                              outline: "none",
                              border: "none",
                            }}
                        >
                          New
                        </button>
                    ) : null}
                  </FlexBox>
                </Box>
              </CardBox>
            </CardMainContainer>
          </Fragment>
        </a>
      </Link>
  );
};

export default ProductCard19;
