
import Link from "next/link";
import React from "react";
import FlexBox from "@component/FlexBox";
import Card, { CardProps } from "../Card";
import Icon from "../icon/Icon";
import Button from "@component/buttons/Button";
import { StyledOfferProductCard } from "./ProductCardStyle";
import { CSSProperties } from "styled-components";
import Typography, { Paragraph, Small } from "@component/Typography";
import styled from "styled-components";

export interface ProductCard1Props extends CardProps {
  className?: string;
  style?: CSSProperties;
  imgUrl?: string;
  title?: string;
  price?: number;
  off?: number;
  rating?: number;
  id?: string | number;

}

const ProductOfferCard: React.FC<any> = (item) => {

  return (
    <StyledOfferProductCard>
      <Card>
        <Link href={`/product-offer/${item?.id}?id=${item?.id}`}>
          <FlexBox
            style={{
              backgroundImage: `url(${item?.thumbnail})`,
              backgroundRepeat: "no-repeat",
              borderRadius: "6px",
              backgroundSize: "cover",
              backgroundPosition: "center",
              margin: "10px",
              height: "280px",
              cursor: "pointer",
            }}
          >
          </FlexBox>
        </Link>
        <Typography m="10px">
          <FlexBox justifyContent="space-between">
            <Typography display="flex">
              <Icon size="14px">calender</Icon>
              <Small fontSize={10} ml={1}>From {item?.start_date?.slice(0, 10)}  to   {item?.end_date?.slice(0, 10)} </Small>
            </Typography>
           
          </FlexBox>
          <Paragraph mt={2} borderBottom="1px solid #DCDCDC"></Paragraph>
          <OfferDes>
            <Paragraph fontSize={15}>{item?.title}</Paragraph>
            <Paragraph fontSize={10} color="#616161">{item?.short_description}</Paragraph>
          </OfferDes>
        </Typography>
      </Card>
      <Link href={`/product-offer/${item?.id}?id=${item?.id}`}>
        <Button ml="15%" mr="15%" mt={3} style={{ color: "#ffff", fontSize: "14px", fontWeight: "500" }} bg="#234A9B"> View Details </Button>
      </Link>
    </StyledOfferProductCard>
  );
};

// ProductOfferCard.defaultProps = {
//   id: "324321",
//   title:
//     "lLExar 512gb Micro Sd Card.<br />(32Gb/56gb/128gb)SDXC/SDHC Flash Memory Card",
//   imgUrl: "/assets/images/products/macbook.png",
//   off: 50,
//   price: 450,
//   rating: 0,
// };

export const OfferDes = styled.p`
text-align: center;
height: 90px;
margin-top: 10px;
   font-family: "Montserrat";
   display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;  
  overflow: hidden;
`;


export default ProductOfferCard;
