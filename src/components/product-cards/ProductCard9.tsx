import { Chip } from "@component/Chip";
// import Image from "@component/Image";
// import Divider from "@component/Divider";
// import Image from "@component/Image";
import Link from "next/link";
import dynamic from "next/dynamic";
import React, { useCallback, useState } from "react";
import Box from "../Box";
import Card from "../Card";
import FlexBox from "../FlexBox";
import Grid from "../grid/Grid";
import Hidden from "../hidden/Hidden";
import Icon from "../icon/Icon";
import Modal from "../modal/Modal";
// import NavLink from "../nav-link/NavLink";
// import ProductIntro from "../products/ProductIntro";
// import Rating from "../rating/Rating";
import { H5, SemiSpan } from "../Typography";
import { AddButton, HeadLine, Pheader } from "./ProductCard1";
import { StyledProductCard9 } from "./ProductCardStyle";
import { Paragraph } from "../Typography";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
// import { SingleProductProps } from "@redux/types/apiProps";
import { addToCompare, addToWishlist } from "@redux/reducers/productReducer";
import { pushToDataLayer,generateEventId } from "lib/gtm";

// Enquiry form: only downloaded when the user hovers/clicks the enquiry button.
const loadEnquiryDialog = () => import("@component/products/EnquiryDialog");
const EnquiryDialog = dynamic(loadEnquiryDialog, { ssr: false });

interface Product {
  id: string;
  name: string;
  price: number;
  category?: string;
  brand?: string;
}

const ProductCard9: React.FC<any> = ({
  title,
  price,
  thumbnail,
  total_quantity,
  discount_type,
  discount_amount,
  slug,
  id,
  ...props
}) => {
  // const [cartAmount, setCartAmount] = useState(0);
  const [open, setOpen] = useState(false);

  const toggleDialog = useCallback(() => {
    setOpen((open) => !open);
  }, []);

  const dispatch = useDispatch();

  // Enquiry products show the enquiry button instead of price + cart.
  const hidePrice = !!props?.enquiry;
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const closeEnquiry = useCallback(() => setEnquiryOpen(false), []);
  const handleEnquiryClick = () => {
    setEnquiryOpen(true);
  };
  const enquiryButton = (
    <button
      type="button"
      onClick={handleEnquiryClick}
      onMouseEnter={loadEnquiryDialog}
      onFocus={loadEnquiryDialog}
      aria-label={`Enquire about ${title}`}
      style={{
        width: "180px",
        backgroundColor: "#0f3460",
        color: "#FFFFFF",
        border: "none",
        borderRadius: "5px",
        padding: "10px 12px",
        fontSize: "15px",
        fontWeight: 700,
        cursor: "pointer",
        whiteSpace: "nowrap",
      }}
    >
      Enquiry Now
    </button>
  );

  const real_price =
    props?.offer_discount_price && props?.offer_discount_price_type === "percentage" || props?.offer_discount_price && props?.offer_discount_price_type === "%"
      ? (price - (price * props.offer_discount_price) / 100).toFixed(2)
      : props?.offer_discount_price && props?.offer_discount_price_type === "flat"
        ? price - props.offer_discount_price
        : price?.toFixed(2);

  const handleCartAmountChange = (amount) => {
    try {
      dispatch(changeCartAmount({
        name: title,
        qty: amount,
        price: real_price,
        imgUrl: thumbnail,
        real_price: props?.offer_discount_id ? price : null,
        id,
        total_quantity,
        vat: props?.vat && props?.vat,
        product_warranty: null,
        offer_product: props?.offer_discount_id ? props?.offer_discount_id : null,
      },));
      toast(`Added to cart`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } catch (e) {
      console.log(e)
    }
  }

  const handleWishList = (amount) => {

    try {
      dispatch(
        addToWishlist({
          name: title,
          qty: amount,
          price: price,
          thumbnail: thumbnail,
          id: id,
          slug: slug,
          total_quantity,
          availibility_upcoming_status: props?.availibility_upcoming_status && props?.availibility_upcoming_status,

          discount_type: props?.offer_discount_price_type ? props?.offer_discount_price_type : null,
          discount_amount: props?.offer_discount_price ? props?.offer_discount_price : null,
          offer_product: props?.offer_discount_id ? props?.offer_discount_id : null,
          is_new: props?.is_new ? props?.is_new : null,
        })
      );
      toast(`Added to wishlist`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } catch (e) {
      console.log(e)
    }
  };

  const handleCompare = () => {
    dispatch(
      addToCompare(id)
    );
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





  return (
    <StyledProductCard9 overflow="hidden" width="100%" {...props}>
      <Grid container spacing={1}>
        <Grid item lg={3} md={3} sm={4} xs={12}>
          {/* <Box position="relative">
            {off && (
              <Chip
                position="absolute"
                bg="primary.main"
                color="primary.text"
                fontSize="10px"
                fontWeight="600"
                p="5px 10px"
                top="10px"
                left="10px"
              >
                {off}% off
              </Chip>
            )}
            <Icon
              color="secondary"
              variant="small"
              className="quick-view"
              onClick={toggleDialog}
            >
              eye-alt
            </Icon>
            <Image
              src={imgUrl}
              alt={title}
              width="100%"
              borderRadius="0.5rem"
            />
          </Box>  */}
          {/* <Link href={`/product/${id}`}> */}
          <FlexBox
            style={{
              backgroundImage: { thumbnail } && `url(${thumbnail})`,
              backgroundRepeat: "no-repeat",
              borderRadius: "6px",
              backgroundSize: "cover",
              backgroundPosition: "center",
              margin: "10px",
              maxHeight:"225px",
            }}
          >
            <HeadLine>

              <Pheader>
                {props?.is_new ? (
                  <Chip
                    position="absolute"
                    bg="#3BB77E"
                    color="primary.text"
                    fontSize="10px"
                    fontWeight="600"
                    p="5px 10px"
                    top="0px"
                  >
                    New
                  </Chip>
                ) : (
                  <Chip></Chip>
                )}
                {props?.offer_discount_price && (
                  <Chip
                    position="absolute"
                    bg="#FF541F"
                    color="primary.text"
                    fontSize="10px"
                    fontWeight="600"
                    p="5px 10px"
                    top="0px"
                  >
                    {props?.offer_discount_price_type === "flat" && (
                      props?.offer_discount_price_type
                    )} {props?.offer_discount_price} {props?.offer_discount_price_type !== "flat" && (
                      props?.offer_discount_price_type
                    )} OFF
                  </Chip>
                )}
              </Pheader>

              {/* {props?.in_house_product && (
                <Pheader>
                  <Chip
                    position="absolute"
                    bg="#3BB77E"
                    color="primary.text"
                    fontSize="10px"
                    fontWeight="600"
                    p="5px 10px"
                    top="0px"
                    marginTop={"5px"}
                  >
                    In House
                  </Chip>
                </Pheader>
              )} */}

            </HeadLine>
          </FlexBox>
          {/* </Link> */}
        </Grid>

        <Grid item lg={6} md={6} sm={8} xs={12}>
          <FlexBox
            flexDirection="column"

            pl={{ xs: "0" }}

            borderLeft="1px solid #dbdbdb"
            borderRight="1px solid #dbdbdb"
            height="100%"
          >
            <Grid lg={12} md={12} sm={12}>
              <div
                style={{
                  borderBottom: "1px solid #dbdbdb",
                  paddingLeft: "15px",
                }}
              >
                <Link href={`/product/${id}?slug=${slug}`}>
                  <a>
                    <div
                      className="product-title9"
                      style={{
                        paddingTop: "20px",
                        paddingBottom: "20px",
                        fontSize: "14px",
                        fontWeight: "800"
                      }}
                    >
                      {title}
                    </div>
                  </a>
                </Link>
              </div>

            </Grid>

            <div
              style={{
                paddingLeft: "15px",
                marginBottom: "12px"
              }}
            >

              <Grid lg={12} md={12} sm={12}>
                <Paragraph paddingTop={2} color="#686868" fontSize={12}>
                  {/* &#x2022; Apple iPhone 5 Unlocked 16GB 32GB 64GB 4G LTE GSM Smartphone */}{props?.short_description}
                </Paragraph>
              </Grid>
            </div>
            <Hidden up="sm">
              <FlexBox
                flexDirection="column"
                alignItems="center"
                justifyContent="space-between"

                height="auto"
                pt="0.5rem"
              >
                <Grid container>
                  <Grid item lg={1} md={1} sm={1}>
                    <a>
                      <Icon
                        className="favorite-icon"
                        // color="primary.muted"
                        variant="large"
                        ml="1rem"
                      >
                        compare
                      </Icon>
                    </a>
                  </Grid>
                  <Grid item lg={1} md={1} sm={1}>
                    <Icon
                      className="favorite-icon outlined-icon"
                      // color="primary.muted"
                      variant="large"
                      ml="7rem"
                      mb="0.5rem"
                    >
                      wish
                    </Icon>
                  </Grid>
                </Grid>


                {hidePrice ? (
                  <FlexBox py="10px" mb="1.5rem">{enquiryButton}</FlexBox>
                ) : (<>
                <div
                  style={{
                    paddingTop: "10px",
                    paddingBottom: "10px"
                  }}
                >
                  <H5 fontWeight={600} color="primary.main">
                    AED {real_price}
                  </H5>
                  {!!price ? (
                    <SemiSpan fontWeight={600}>
                      {real_price === price?.toFixed(2) ? (
                        <p> &nbsp; </p>
                      ) : (
                        <del>AED {price?.toFixed(2)}</del>
                      )}

                    </SemiSpan>
                  ) : (
                    <SemiSpan fontWeight={600}>
                      <p> &nbsp; </p>
                    </SemiSpan>
                  )}
                </div>
                {/* <Icon className="favorite-icon" color="primary" variant="small">
              heart-filled
            </Icon> */}

                <FlexBox
                  mb="1.5rem"
                >

<AddButton onClick={() => handleCartAmountChange(1)} 
              disabled={props?.total_quantity<=0
              || props?.availibility_upcoming_status 
              }>
                {
                  props?.availibility_upcoming_status?
                  <div style={{color:"#1cab8f"}}>Upcoming</div>
                  :
                  props?.total_quantity<=0 ? (<div style={{
                  color: "red"
                }}>Out of Stock</div> ) : "Add to Cart" 

                }

               
               </AddButton>
                </FlexBox>
                </>)}

                  {/* <AddButton
                    style={{ width: "180px" }}
                   
                    onClick={() => handleCartAmountChange(
                      1
                    )}

                  >
                    <Paragraph
                      fontSize={14}

                    >
                      Add To Cart
                    </Paragraph>
                  </AddButton> */}
              </FlexBox>
            </Hidden>
          </FlexBox>
        </Grid>

        <Hidden as={Grid} down="sm" item lg={3} md={3} sm={12} xs={12}>
          <FlexBox
            flexDirection="column"
            alignItems="center"
            justifyContent="space-between"

            height="auto"
            pt="3rem"
            ml="auto"
          >



            <Grid container>
              <Grid item lg={1} md={1} sm={1}>
                <a>
                  <Icon
                    className="favorite-icon"
                    // color="primary.muted"
                    variant="large"
                    ml="3rem"
                    onClick={() => handleCompare()}
                  >
                    compare
                  </Icon><Paragraph mt={2} ml={2} textAlign="center" width={100} fontSize={10}>Add to compare</Paragraph>
                </a>
              </Grid>
              <Grid item lg={1} md={1} sm={1}>
                <a>

                  <Icon
                    className="favorite-icon outlined-icon"
                    // color="primary.muted"
                    variant="large"
                    ml="7rem"
                    mb="0.5rem"
                    onClick={() => handleWishList(1)}
                  >
                    wish
                  </Icon><Paragraph style={{ marginLeft: "80px" }} textAlign="center" width={100} fontSize={10}>Add to Wishlist</Paragraph>

                </a>
              </Grid>
            </Grid>


            {hidePrice ? (
              <FlexBox pt="40px" pb="10px">{enquiryButton}</FlexBox>
            ) : (<>
            <div
              style={{
                paddingTop: "40px",
                paddingBottom: "10px"
              }}
            >
              <H5 fontWeight={600} color="primary.main">
                AED {real_price}
              </H5>
              {price ? (
                <SemiSpan fontWeight="600">
                  {real_price === price?.toFixed(2) ? (
                    <p> &nbsp; </p>
                  ) : (
                    <del>AED {price?.toFixed(2)}</del>
                  )}
                </SemiSpan>
              ) :
                (
                  <SemiSpan fontWeight="600">
                    <p> &nbsp; </p>
                  </SemiSpan>)}
            </div>
            {/* <Icon className="favorite-icon" color="primary" variant="small">
              heart-filled
            </Icon> */}

            <FlexBox
              alignItems="center"

            >
              <AddButton
                style={{ width: "180px" }}
                // color="#3d87ff"
                // padding="5px 30px"
                // size="none"
                // backgroundColor="#dbdbdb"
                onClick={() => handleCartAmountChange(
                  1
                )}

              >
                <Paragraph
                  fontSize={14}

                >
                  Add To Cart
                </Paragraph>
              </AddButton>
            </FlexBox>
            </>)}
          </FlexBox>
        </Hidden>
      </Grid>

      <Modal open={open} onClose={toggleDialog}>
        <Card p="1rem" position="relative">
          {/* <ProductIntro imgUrl={[imgUrl]} title={title} price={price} /> */}
          <Box
            position="absolute"
            top="0.75rem"
            right="0.75rem"
            cursor="pointer"
          >
            <Icon
              className="close"
              color="primary"
              variant="small"
              onClick={toggleDialog}
            >
              close
            </Icon>
          </Box>
        </Card>
      </Modal>

      {enquiryOpen && (
        <EnquiryDialog productId={id} productTitle={title} onClose={closeEnquiry} />
      )}
    </StyledProductCard9>
  );
};


export default ProductCard9;
