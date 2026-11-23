import Link from "next/link";
import dynamic from "next/dynamic";
import VariantImage from "@component/VariantImage";
import styled from "styled-components";
import Box from "@component/Box";

import Icon from "@component/icon/Icon";
import FlexBox from "@component/FlexBox";

import React, { FC, useState, useCallback, Fragment } from "react";
import { IconButton } from "@component/new-home-page/buttons";
import { H3, H4, Paragraph } from "@component/Typography";

import { SingleProductProps } from "@models/apiProps";
// import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addToCompare, addToWishlist } from "@redux/reducers/productReducer";
// import { changeCartAmount } from "@redux/reducers/cartReducer";

import { IoIosHeartEmpty, IoMdHeart, IoIosGitCompare  } from "react-icons/io";
import { pushToDataLayer,generateEventId } from "lib/gtm";

// Enquiry form: only downloaded when the user hovers/clicks the enquiry button.
const loadEnquiryDialog = () => import("@component/products/EnquiryDialog");
const EnquiryDialog = dynamic(loadEnquiryDialog, { ssr: false });

interface Product {
  id: string;
  name: string;
  price: number;
  category?: string;
  sku?:string;
}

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
// type ProductCard19Props = {
//   img: string;
//   name: string;
//   slug: string;
//   price: number;
//   reviews: number;
//   images: string[];
//   id: string | number;
// };
// ==============================================================

type ProductCard19Props = SingleProductProps & {
  /**
   * Above-the-fold cards: "high" = eager + fetchpriority high (the LCP image),
   * "eager" = eager load without the priority hint. Default: lazy.
   */
  imagePriority?: "high" | "eager";
};

const ProductCard19: FC<ProductCard19Props> = (props) => {
  const {
    discount_amount,
    thumbnail,
    title,
    price,
    offer_discount_price,
    offer_discount_price_type,
    id,
    slug,
    sku,
    imagePriority,
  } = props;

  const item = props;
  const [isFavorite, setIsFavorite] = useState(false);
  // Enquiry products show the enquiry button instead of a price.
  const hidePrice = !!item?.enquiry;
  // const [open, setOpen] = useState(false);
  // const toggleDialog = useCallback(() => {
  //   setOpen((open) => !open);
  // }, []);
  const dispatch = useDispatch();
  const real_price =
    (offer_discount_price && offer_discount_price_type === "percentage") ||
    (offer_discount_price && offer_discount_price_type === "%")
      ? (price - (price * offer_discount_price) / 100).toFixed(2)
      : offer_discount_price && offer_discount_price_type === "flat"
      ? price - offer_discount_price
      : item.price?.toFixed(2);
  // handle favourite
  // const handleFavorite = () => setIsFavorite((fav) => !fav);
  // const handleCartAmountChange = (amount: number) => {
  //   dispatch(
  //     changeCartAmount({
  //       name: item?.title && item?.title,
  //       qty: amount && amount,
  //       price: real_price && real_price,
  //       real_price: item?.offer_discount_id ? item?.price : null,
  //       imgUrl: item?.thumbnail && item?.thumbnail,
  //       id: item?.id && item?.id,
  //       vat: item?.vat && item?.vat,
  //       total_quantity: item?.total_quantity && item?.total_quantity,
  //       product_warranty: null,
  //       offer_product: item?.offer_discount_id ? item?.offer_discount_id : null,
  //     })
  //   );
  //   toast(`Added to cart`, {
  //     position: "top-right",
  //     autoClose: 2000,
  //     hideProgressBar: true,
  //     closeOnClick: true,
  //     pauseOnHover: true,
  //     draggable: true,
  //     progress: undefined,
  //   });
  // };
  // Calculate the discount amount
  const discountAmount = Number(real_price) - Number(discount_amount);

  // Calculate the percentage discount
  const percentDiscount = (discountAmount / Number(real_price)) * 100;
  const handleWishList = (amount: number, isRemoving?: boolean) => {
    dispatch(
        addToWishlist({
          name: item?.title,
          qty: amount,
          price: item?.price,
          imgUrl: item?.thumbnail,
          availibility_upcoming_status: item?.availibility_upcoming_status,
          id: item?.id,
          slug: item?.slug,
          total_quantity: item?.total_quantity,
          discount_type: item?.offer_discount_price_type || null,
          discount_amount: item?.offer_discount_price || null,
          is_new: item?.is_new || null,
        })
    );

    toast(
        isRemoving ? "Removed from wishlist" : "Added to wishlist",
        {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        }
    );
  };
  const trackProductOpen = () => {
    const eventId = generateEventId();
    const itemPrice = Number(real_price);

    pushToDataLayer({
      event: "view_item",
      event_id: eventId,
      ecommerce: {
        currency: "AED",
        value: itemPrice,
        items: [
          {
            item_id: sku,
            item_name: title,
            price: itemPrice,
          },
        ],
      },
    });
  };

  const handleCompare = () => {
    dispatch(addToCompare(item && item?.id));
    toast(`Added to compare`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const [isCompared, setIsCompared] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const closeEnquiry = useCallback(() => setEnquiryOpen(false), []);

  // The card is a link: keep the click from navigating.
  const handleEnquiryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEnquiryOpen(true);
  };

  // const router = useRouter();
  return (
    <>
      <Link href={`/${slug}`}

>

        <a
          onClick={trackProductOpen}
          style={{ cursor: "pointer", minWidth:0}}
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
                  {isFavorite ? (
                      <span
                          className="fav-btn"
                          onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setIsFavorite(false);
                              handleWishList(Number(real_price), true);
                          }}
                      >
                          <IoMdHeart className="fav-icon" color="red" />
                      </span>
                  ) : (
                      <span
                          className="fav-btn"
                          onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setIsFavorite(true);
                              handleWishList(Number(real_price), false);
                          }}
                      >
                          <IoIosHeartEmpty className="fav-icon" color="black" />
                      </span>
                  )}


                  {/* Compare icon stays as custom SVG (or can also be replaced with a react-icon later) */}
                    <span
                        className="compare-btn"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setIsCompared(true); // only sets once
                            handleCompare();
                        }}
                    >
                      <IoIosGitCompare
                          className="compare-icon"
                          color={isCompared ? "#f73f00" : "black"}
                      />
                    </span>

                </FlexBox>
              </FlexBox>
              <CardBox mt={"5px"} mb={"6px"}>
                <CardMedia>
              <Link href={`/${slug}`} passHref>
    <div className="image-wrapper">
        {isLoading && <div className="shimmer" />}

        {thumbnail ? (
            <VariantImage
                src={thumbnail}
                variantSizes={[400, 800]}
                // Cards: ~230-280px on desktop, half width on tablets, up to full width on phones.
                sizes="(max-width: 425px) 100vw, (max-width: 1024px) 50vw, 280px"
                width={300}
                height={300}
                alt={title}
                style={{ display: "block", width: "100%", height: "auto", aspectRatio: "1 / 1", objectFit: "contain" }}
                className="product-img"
                highPriority={imagePriority === "high"}
                loading={imagePriority ? "eager" : "lazy"}
                onLoaded={() => setIsLoading(false)}
            />
        ) : (
            <img
                src="/assets/images/placeholder.png"
                alt={title}
                style={{ objectFit: "contain", width: "100%", height: "auto" }}
                className="product-img"
            />
        )}
    </div>
</Link>

                  <AddToCartButton
                      className="product-actions"
                      aria-label={`Quick view ${title}`}
                      // onClick={() =>}
                  >
                    <Icon size="18px">eye</Icon>
                  </AddToCartButton>

                  <FavouriteButton
                      style={{ cursor: "pointer" }}
                      className="product-actions"
                      aria-label={isFavorite ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
                      aria-pressed={isFavorite}
                      onClick={() => {
                        const isRemoving = isFavorite;
                        setIsFavorite(!isFavorite);
                        handleWishList(Number(real_price), isRemoving);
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
<div style={hidePrice ? { width: "100%" } : { whiteSpace: item.is_new ? "normal" : "nowrap" }}>
                      {hidePrice ? (
                        <button
                          type="button"
                          className="enquiry-btn"
                          onClick={handleEnquiryClick}
                          onMouseEnter={loadEnquiryDialog}
                          onFocus={loadEnquiryDialog}
                          aria-label={`Enquire about ${title}`}
                          style={{
                            display: "block",
                            width: "100%",
                            backgroundColor: "#0f3460",
                            color: "#FFFFFF",
                            border: "none",
                            borderRadius: "5px",
                            padding: "10px 12px",
                            fontSize: "15px",
                            fontWeight: 700,
                            lineHeight: 1.2,
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                          }}
                        >
                          Enquiry Now
                        </button>
                      ) : (
                        <>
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
                        </>
                      )}
                    </div>
                    {item.is_new && !hidePrice ? (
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
      {/* Outside the <Link>: portal events still bubble through the React
          tree and would otherwise trigger the card's navigation. */}
      {enquiryOpen && (
        <EnquiryDialog productId={id} productTitle={title} onClose={closeEnquiry} />
      )}
    </>
  );
};

export default ProductCard19;
