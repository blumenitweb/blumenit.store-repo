// import ProductIntro from "@component/products/ProductIntro";
// import { useAppContext } from "@context/app/AppContext";
// import { CartItem } from "@reducer/cartReducer";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import Box from "../Box";
import Card from "../Card";
import { Chip } from "../Chip";

import Icon from "../icon/Icon";
import Modal from "../modal/Modal";
import { StyledProductCard1 } from "./ProductCardStyle";
import styled from "styled-components";
import { useDispatch } from "react-redux";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import { Paragraph } from "@component/Typography";
import { addToCompare, addToWishlist } from "@redux/reducers/productReducer";
import { toast } from "react-toastify";
import Typography from "@component/Typography";
import FlexBox from "@component/FlexBox";
import { useAppSelector } from "@redux/hooks";

const BrandProductCard1: React.FC<any> = (item) => {
  const offerData = useAppSelector((state) => state.offer.offerData);
  const discount_price = offerData?.discount_price || 0;
  const discount_price_title = offerData?.discount_price_title;
  const [open, setOpen] = useState(false);
  // const dispatch = useDispatch();

  // const { state, dispatch } = useAppContext();
  // const cartItem: CartItem = state.cart.cartList.find((item) => item.id === id);

  const toggleDialog = useCallback(() => {
    setOpen((open) => !open);
  }, []);
  const dispatch = useDispatch();
  const real_price =
    (discount_price && discount_price_title === "percentage") ||
    (discount_price && discount_price && discount_price_title === "%")
      ? (item.price - (item.price * discount_price) / 100).toFixed(2)
      : discount_price && discount_price_title === "flat"
      ? item.price - discount_price
      : item.price?.toFixed(2);

  const handleCartAmountChange = (amount: number) => {
    dispatch(
      changeCartAmount({
        name: item?.title && item?.title,
        qty: amount && amount,
        price: real_price && real_price,
        imgUrl: item?.thumbnail && item?.thumbnail,
        id: item?.id && item?.id,
        vat: item?.vat && item?.vat,
        total_quantity: item?.total_quantity && item?.total_quantity,
        product_warranty: null,
        real_price: item?.price && item?.price,
        offer_product: offerData?.id && offerData?.id,
      })
    );
    toast(`Added to cart`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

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
        offer_product: offerData?.id && offerData?.id,
        is_new: item?.is_new && item?.is_new,
      })
    );
    toast(`Added to wishlist`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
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
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  return (
    <StyledProductCard1>
      {/* <Link href={`/product/${item.id}?slug=${item.slug}`}>
      <a> */}
      <Card>
        <Pheader>
          {item?.is_new ? (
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

          {!!discount_price && (
            <Chip
              position="absolute"
              bg="#FF541F"
              color="primary.text"
              fontSize="10px"
              fontWeight="600"
              p="5px 10px"
              top="0px"
            >
              {discount_price_title === "flat" && discount_price_title}{" "}
              {discount_price} {discount_price_title !== "flat" && "%"} Off
            </Chip>
          )}
        </Pheader>
        <div className="image-holder">
          <FlexBox mr={2} mt="16%" className="extra-icons">
            <Icon
              className="favorite-icon"
              size="30px"
              variant="small"
              onClick={() => handleCompare()}
              style={{ cursor: "pointer" }}
            >
              compare
            </Icon>
            <Icon
              mt={1}
              className="favorite-icon"
              size="30px"
              variant="small"
              style={{ cursor: "pointer" }}
              onClick={() => handleWishList(1)}
            >
              wish
            </Icon>
          </FlexBox>
        </div>

        <FlexBox
          style={{
            backgroundImage: `url(${item.thumbnail})`,
            backgroundRepeat: "no-repeat",
            borderRadius: "6px",
            backgroundSize: "cover",
            backgroundPosition: "center",
            margin: "20px 15px 15px 15px",
            maxHeight: "225px",
          }}
        >
          <HeadLine>
            {/* {item.in_house_product && (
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
      </Card>
      {/* </a>
      </Link> */}
      <div>
        <div>
          <div>
            <Pwrapper>
              <Link href={`/product/${item.id}?slug=${item.slug}`}>
                <a>
                  <Ptitle>{item.title}</Ptitle>
                </a>
              </Link>
            </Pwrapper>
            <Typography>
              <FlexBox>
                {/* <Icon
              mt={1}
              className="favorite-icon"
              size="10px"
              variant="small"
              onClick={() => handleWishList(1)}
            >
              ball
            </Icon> */}
                {/* <Paragraph mx={1}> {item?.short_description}</Paragraph> */}
                <KeyFeature>
                  {item?.product_specification[0]?.specification_values?.map(
                    (item, index) => {
                      return (
                        <li key={index}>
                          {item?.key} {item?.value}
                        </li>
                      );
                    }
                  )}
                </KeyFeature>
              </FlexBox>
            </Typography>
            {/* <Rating value={rating || 0} outof={5} color="warn" readonly /> */}

            <Paragraph
              style={{ borderBottom: "1px solid lightgray" }}
            ></Paragraph>

            <Wrapper>
              <PriceColor>
                AED <PriceBold>{real_price}</PriceBold>
              </PriceColor>
              {!!item.price ? (
                <SubPrice>
                  {real_price === item.price?.toFixed(2) ? (
                    <p> &nbsp; </p>
                  ) : (
                    <del>AED {item.price?.toFixed(2)}</del>
                  )}
                </SubPrice>
              ) : (
                <SubPrice>
                  <p> &nbsp; </p>
                </SubPrice>
              )}
            </Wrapper>
            <AddtoCart>
              <AddButton
                onClick={() => handleCartAmountChange(1)}
                disabled={
                  item?.total_quantity <= 0 ||
                  item?.availibility_upcoming_status
                }
              >
                {item?.availibility_upcoming_status ? (
                  <div style={{ color: "#1cab8f" }}>Upcoming</div>
                ) : item?.total_quantity <= 0 ? (
                  <div
                    style={{
                      color: "red",
                    }}
                  >
                    Out of Stock
                  </div>
                ) : (
                  "Add to Cart"
                )}
              </AddButton>
              {/* <AddButton>Add To Card</AddButton> */}
            </AddtoCart>
          </div>
        </div>
      </div>

      <Modal open={open} onClose={toggleDialog}>
        <Card p="1rem" position="relative">
          {/* <ProductIntro
            imgUrl={[item.thumbnail]}
            title={item.title}
            price={item.price}
            id={item.id.toString()}
          /> */}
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
    </StyledProductCard1>
  );
};

export const Wrapper = styled.div`
  text-align: center;
  line-height: 1;
`;
export const PriceBold = styled.span`
  font-weight: bold;
  font-size: 18px;
`;
export const SubPrice = styled.p`
  color: #bdbdbd;
  font-size: 13px;
  margin-top: -6px;
`;

export const PriceColor = styled.p`
  color: #f73f00;
  font-size: 18px;
  font-weight: regular;
  font-family: "Montserrat";
`;

export const AddtoCart = styled.div`
  margin: 0px 10px 0px 10px;
`;

export const AddButton = styled.button`
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
  border: none;
  color: #3648b8;
  background: #e2e5ec;
  hover-effect: true;
  cursor: pointer;
  font-size: 14px;
  font-weight: meidum;
  font-family: "Montserrat";
`;

export const Pwrapper = styled.div`
  border-bottom: 1px solid lightgray;
  border-top: 2px solid lightgray;
`;

export const Ptitle = styled.p`
  margin: 8px 12px 8px 12px;
  font-size: 14px;
  height: 60px;
  font-family: "Montserrat";
  font-weight: medium;
  color: #000000;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const KeyFeature = styled.ul`
  display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: #686868;
  height: 125px;
  margin-left: -13px;
`;

{
  /* <KeyFeature style={{marginLeft:"-13px",color:"#686868",height:"125px"}}> */
}

export const Pheader = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const HeadLine = styled.div`
  color: white;
  height: 30vh;
  width: 100%;
`;

export default BrandProductCard1;
