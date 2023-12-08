// import ProductIntro from "@component/products/ProductIntro";
// import { useAppContext } from "@context/app/AppContext";
// import { CartItem } from "@reducer/cartReducer";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import FlexBox from "@component/FlexBox";
import Box from "../Box";
import Card from "../Card";
import { Chip } from "../Chip";
import Icon from "../icon/Icon";
import Modal from "../modal/Modal";
import { StyledProductCard1 } from "./ProductCardStyle";
import styled from "styled-components";
import { useDispatch } from "react-redux";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import { addToCompare } from "@redux/reducers/productReducer";
import { addToWishlist } from "@redux/reducers/productReducer";
import { toast } from "react-toastify";
// import { changeCartAmount } from "@redux/reducers/cartReducer";
// import { useDispatch } from "react-redux";

const ProductCard1: React.FC<any> = (data) => {
  const [open, setOpen] = useState(false);

  // const dispatch = useDispatch();

  // const { state, dispatch } = useAppContext();
  // const cartItem: CartItem = state.cart.cartList.find((item) => item.id === id);

  const toggleDialog = useCallback(() => {
    setOpen((open) => !open);
  }, []);
  const dispatch = useDispatch();
  const real_price =
    (data?.offer_discount_price &&
      data?.offer_discount_price_type === "percentage") ||
    (data?.offer_discount_price && data?.offer_discount_price_type === "%")
      ? (data.price - (data.price * data.offer_discount_price) / 100).toFixed(2)
      : data?.offer_discount_price && data?.offer_discount_price_type === "flat"
      ? data.price - data.offer_discount_price
      : data.price?.toFixed(2);
  const handleCartAmountChange = (amount) => {
    dispatch(
      changeCartAmount({
        name: data?.title && data?.title,
        qty: amount && amount,
        vat: data?.vat && data?.vat,
        price: real_price,
        real_price: data?.offer_discount_id ? data?.price : null,
        imgUrl: data?.thumbnail && data?.thumbnail,
        id: data?.id && data?.id,
        total_quantity: data?.total_quantity && data?.total_quantity,
        product_warranty: null,
        offer_product: data?.offer_discount_id ? data?.offer_discount_id : null,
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

  const handleWishList = (amount) => {
    dispatch(
      addToWishlist({
        name: data?.title && data?.title,
        qty: amount && amount,
        price: data?.price && data?.price,
        thumbnail: data?.thumbnail && data?.thumbnail,
        availibility_upcoming_status:
          data?.availibility_upcoming_status &&
          data?.availibility_upcoming_status,
        id: data?.id && data?.id,
        slug: data?.slug && data?.slug,
        total_quantity: data?.total_quantity && data?.total_quantity,
        discount_type: data?.offer_discount_price_type
          ? data?.offer_discount_price_type
          : null,
        discount_amount: data?.offer_discount_price
          ? data?.offer_discount_price
          : null,
        offer_product: data?.offer_discount_id ? data?.offer_discount_id : null,
        is_new: data?.is_new ? data?.is_new : null,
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
    dispatch(addToCompare(data && data?.id));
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
      <Card>
        <Pheader>
          {data?.is_new ? (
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

          {data?.offer_discount_price && (
            <Chip
              position="absolute"
              bg="#FF541F"
              color="primary.text"
              fontSize="10px"
              fontWeight="600"
              p="5px 10px"
              top="0px"
            >
              {data?.offer_discount_price_type === "flat" &&
                data?.offer_discount_price_type}{" "}
              {data?.offer_discount_price}{" "}
              {data?.offer_discount_price_type !== "flat" &&
                data?.offer_discount_price_type}{" "}
              OFF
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
            backgroundImage: `url(${
              data?.thumbnail
                ? data.thumbnail
                : "/assets/images/placeholder.jpg"
            })`,
            backgroundRepeat: "no-repeat",
            borderRadius: "6px",
            backgroundSize: "cover",
            backgroundPosition: "center",
            margin: "20px 15px 15px 15px",
            maxHeight: "225px",
          }}
        >
          <HeadLine>
            {/* {data.in_house_product && (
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

      <div>
        <div>
          <div>
            <Pwrapper>
              <Link href={`/product/${data.id}?slug=${data.slug}`}>
                <a>
                  <Ptitle>{data.title}</Ptitle>
                </a>
              </Link>
            </Pwrapper>

            {/* <Rating value={rating || 0} outof={5} color="warn" readonly /> */}

            <Wrapper>
              <PriceColor>
                AED <PriceBold>{real_price}</PriceBold>
              </PriceColor>
              {!!data.price ? (
                <SubPrice>
                  {real_price === data.price?.toFixed(2) ? (
                    <p> &nbsp; </p>
                  ) : (
                    <del>AED {data.price?.toFixed(2)}</del>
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
                  data?.total_quantity <= 0 ||
                  data?.availibility_upcoming_status
                }
              >
                {data?.availibility_upcoming_status ? (
                  <div style={{ color: "#1cab8f" }}>Upcoming</div>
                ) : data?.total_quantity <= 0 ? (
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
          {/* <ProductIntro imgUrl={[imgUrl]} title={title} price={price} id={id} /> */}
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
  font-size: 12px;
  margin-bottom: 15px;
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

export const Pheader = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const HeadLine = styled.div`
  color: white;
  height: 30vh;
  width: 100%;
`;

export default ProductCard1;
