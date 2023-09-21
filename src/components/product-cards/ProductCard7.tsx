import Box from "@component/Box";
import Image from "@component/Image";
// import Link from "next/link";
import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import Button from "../buttons/Button";
import IconButton from "../buttons/IconButton";
import FlexBox from "../FlexBox";
import Icon from "../icon/Icon";
import Typography from "../Typography";
import { StyledProductCard7 } from "./ProductCardStyle";

export interface ProductCard7Props {
  id: string | number;
  name: string;
  qty: number;
  price: number;
  imgUrl?: string;
}

const ProductCard7: React.FC<any> = ({
  id,
  name,
  qty,
  price,
  imgUrl,
  ...props
}) => {
  const real_price = props?.discount_amount && props?.discount_type?.title ==="percentage" ? (price - (price * props.discount_amount) / 100).toFixed(2): props?.discount_amount && props?.discount_type?.title ==="flat" ?(price-props.discount_amount):price?.toFixed(2) 
  const dispatch = useDispatch();
  const handleCartAmountChange = (amount) => {
    dispatch(changeCartAmount({
      qty: amount,
      name,
      price: real_price,
      imgUrl,
      vat: props?.vat && props?.vat,
      id,
      product_warranty: null,
    },));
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

  return (
    <StyledProductCard7 {...props} >
      <Image
        src={imgUrl || "/assets/images/products/iphone-xi.png"}
        size={140}
        display="block"
        alt={name}
      />
      <FlexBox
        className="product-details"
        flexDirection="column"
        justifyContent="space-between"
        minWidth="0px"
        width="100%"
      >
        {/* <Link href={`/product/${id}`}> */}
          <a>
            <Typography
              className="title"
              fontWeight="600"
              fontSize="18px"
              mb="0.5rem"
            >
              {name}
            </Typography>
          </a>
        {/* </Link> */}
        <Box position="absolute" right="1rem" top="1rem">
          <IconButton
            padding="4px"
            ml="12px"
            size="small"
            onClick={()=>handleCartAmountChange(0)}
          >
            <Icon size="1.25rem">close</Icon>
          </IconButton>
        </Box>

        <FlexBox
          // width="100%"
          justifyContent="space-between"
          alignItems="flex-end"
        >
          <FlexBox flexWrap="wrap" alignItems="center">
            <Typography color="gray.600" mr="0.5rem">
              ${price.toFixed(2)} x {qty}
            </Typography>
            <Typography fontWeight={600} color="primary.main" mr="1rem">
              ${(price * qty).toFixed(2)}
            </Typography>
          </FlexBox>

          <FlexBox alignItems="center">
            <Button
              variant="outlined"
              color="primary"
              padding="5px"
              size="none"
              borderColor="primary.light"
              onClick={()=>handleCartAmountChange(qty - 1)}
              disabled={qty === 1}
            >
              <Icon variant="small">minus</Icon>
            </Button>
            <Typography mx="0.5rem" fontWeight="600" fontSize="15px">
              {qty}
            </Typography>
            <Button
              variant="outlined"
              color="primary"
              padding="5px"
              size="none"
              borderColor="primary.light"
              onClick={()=>handleCartAmountChange(qty + 1)}
            >
              <Icon variant="small">plus</Icon>
            </Button>
          </FlexBox>
        </FlexBox>
      </FlexBox>
    </StyledProductCard7>
  );
};

export default ProductCard7;
