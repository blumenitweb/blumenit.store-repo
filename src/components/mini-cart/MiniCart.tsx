import Avatar from "@component/avatar/Avatar";
import FlexBox from "@component/FlexBox";
import { changeCartAmount, selectCart } from "@redux/reducers/cartReducer";
import NextImage from "next/image";
import Link from "next/link";
import React, { Fragment } from "react";
import Button from "../buttons/Button";
import Divider from "../Divider";
import Icon from "../icon/Icon";
import Typography, { H5, Paragraph, Tiny } from "../Typography";
import { StyledMiniCart } from "./MiniCartStyle";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@redux/hooks";
import { CartItem } from "@redux/types/reduxTypes";

type MiniCartProps = {
  toggleSidenav?: () => void;
};

const MiniCart: React.FC<MiniCartProps> = ({ toggleSidenav }) => {
  const cartList = useAppSelector(selectCart);
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);

  const dispatch = useDispatch();

  const handleCartAmountChange = (amount, product) => {
    dispatch(
      changeCartAmount({
        ...product,
        qty: amount,
        vat: product?.vat && product?.vat,
        product_warranty: null,
      })
    );
  };

  // const getTotalPrice = () => {
  //   return (
  //     cartList.reduce(
  //       (accumulator, item) => accumulator + item?.warranty_real_price ? ( item?.warranty_real_price * item.qty) : (item.price * item.qty),
  //       0
  //     ) || 0
  //   );
  // };

  return (
    <StyledMiniCart>
      <div className="cart-list">
        <FlexBox alignItems="center" m="0px 20px" height="74px">
          <Icon size="1.75rem">bag</Icon>
          <Typography fontWeight={600} fontSize="16px" ml="0.5rem">
            {cartList.length} item
          </Typography>
        </FlexBox>
        <Divider />

        {!!!cartList.length && (
          <FlexBox
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="calc(100% - 80px)"
          >
            <NextImage
              src="/assets/images/logos/shopping-bag.svg"
              width="90px"
              height="100%"
            />
            <Paragraph
              mt="1rem"
              color="text.muted"
              textAlign="center"
              maxWidth="200px"
            >
              Your shopping bag is empty. Start shopping
            </Paragraph>
          </FlexBox>
        )}
        {cartList?.map((item: CartItem) => (
          <Fragment key={item?.id}>
            <div className="cart-item">
              <FlexBox alignItems="center" flexDirection="column">
                <Button
                  variant="outlined"
                  color="primary"
                  padding="5px"
                  size="none"
                  borderColor="primary.light"
                  borderRadius="300px"
                  onClick={() => handleCartAmountChange(1, item)}
                  disabled={item?.qty >= item?.total_quantity}
                >
                  <Icon variant="small">plus</Icon>
                </Button>
                <Typography fontWeight={600} fontSize="15px" my="3px">
                  {item?.qty}
                </Typography>
                <Button
                  variant="outlined"
                  color="primary"
                  padding="5px"
                  size="none"
                  borderColor="primary.light"
                  borderRadius="300px"
                  onClick={() => handleCartAmountChange(-1, item)}
                  disabled={item?.qty === 1}
                >
                  <Icon variant="small">minus</Icon>
                </Button>
              </FlexBox>

              
                <a>
                  <Avatar
                    src={item?.imgUrl || "/assets/images/products/iphone-x.png"}
                    mx="1rem"
                    alt={item?.name}
                    size={76}
                  />
                </a>
          

              <div className="product-details">
               
                  <a>
                    <H5 className="title" fontSize="14px">
                      {item?.name}
                    </H5>
                  </a>
               
                <Tiny color="text.muted">
                {/* discount_amount && discount_type?.title ==="percentage" ? (price - (price * discount_amount) / 100).toFixed(2): discount_amount && discount_type?.title ==="flat" ?(price-discount_amount):price?.toFixed(2)  */}
                  {/* AED{item?.price?.toFixed(2)} x {item.qty} */}
                  AED {item?.warranty_real_price ? (item?.warranty_real_price).toFixed(2) : Number(item?.price).toFixed(2)}
                </Tiny>
                <Typography
                  fontWeight={600}
                  fontSize="14px"
                  color="primary.main"
                  mt="4px"
                >
                  AED {(item?.warranty_real_price ? item?.warranty_real_price * item?.qty : item?.price * item?.qty).toFixed(2)}
                </Typography>
              </div>

              <Icon
                className="clear-icon"
                size="1rem"
                ml="1.25rem"
                onClick={() => handleCartAmountChange(0, item)}
              >
                close
              </Icon>
            </div>
            <Divider />
          </Fragment>
        ))}
      </div>

      {!!cartList?.length && (
            <Fragment  >
          <Link href={!isLoggedIn ? "/checkout-process" : "/checkout"}>
            <Button
             
              variant="contained"
              color="primary"
              m="1rem 1rem 0.75rem"
              onClick={toggleSidenav}
            >
              <Typography fontWeight={600}>
                Checkout Now (AED {cartList?.map((item: CartItem) => item?.warranty_real_price ? ( item?.warranty_real_price * item?.qty) : (item?.price * item?.qty)).reduce((a, b) => a + b, 0).toFixed(2)})
              </Typography>
            </Button>
          </Link>
          <Link href="/cart">
            <Button
            className="viewCart"
              color="primary"
              variant="outlined"
              m="0px 1rem 6rem"
               onClick={toggleSidenav}
            >
              <Typography fontWeight={600}>View Cart</Typography>
            </Button>
          </Link>
        </Fragment>
       )}
    </StyledMiniCart>
  );
};

MiniCart.defaultProps = {
  toggleSidenav: () => {},
};

export default MiniCart;
