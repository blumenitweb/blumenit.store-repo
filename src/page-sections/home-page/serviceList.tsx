import { FC } from "react";
import styled from "styled-components";
import Box from "@component/Box";

import FlexBox from "@component/FlexBox";
import Container from "@component/Container";
import { H4, Span } from "@component/Typography";
import { theme } from "@utils/theme";
import { deviceSize } from "@utils/constants";

import Image from "next/image";

// custom styled components
const StyledFlexBox = styled(Box)({
  display: "grid",
  padding: "2rem 0",
  backgroundColor: "white",
  boxShadow: theme.shadows[5],
  gridTemplateColumns: "repeat(4, 1fr)",
  borderRadius: 10,

  [`@media(max-width: ${deviceSize.md}px)`]: {
    gap: 30,
    gridTemplateColumns: "repeat(2, 1fr)",
  },

  [`@media(max-width: ${deviceSize.sm}px)`]: {
    gap: 30,
    paddingLeft: "2rem",
    paddingRight: "2rem",
    gridTemplateColumns: "1fr",
  },
});

const ServiceItem = styled(FlexBox)({
  gap: "1rem",
  alignItems: "center",
  justifyContent: "center",
  borderRight: `1px solid ${theme.colors.gray[400]}`,
  ":last-child": { borderRight: 0 },
  [`@media(max-width: ${deviceSize.md}px)`]: {
    ":nth-of-type(even)": { borderRight: 0 },
  },
  [`@media(max-width: ${deviceSize.sm}px)`]: {
    borderRight: 0,
    justifyContent: "flex-start",
  },
});

// ===========================================================
const serviceList = [
  {
    image: "/assets/images/icon1.png",
    title: "CUSTOMER CARE",
    description: "Free shipping in all order",
    link: "/",
  },
  {
    image: "/assets/images/icon2.png",
    title: "QUOTE FOR CORPORATE",
    // description: `${homeInfo[0]?.email}`,
    description: "info@blumenit.com",
    link: "/corporate",
  },
  {
    image: "/assets/images/icon3.png",
    title: "WHOLESALE PRICE",
    description: "blumencomputer@gmail.com",
    link: "/request-quote",
  },
  {
    image: "/assets/images/icon4.png",
    title: "INCLUSIVE VAT",
    description: "All prices include VAT",
    link: "/",
  },
];
// ===========================================================

const ServiceList: FC = () => {
  return (
    <Container mt="4rem">
      <StyledFlexBox>
        {serviceList.map((item, ind) => {
          return (
            <ServiceItem flexGrow={1} key={ind}>
              <Image
                width={40}
                height={40}
                src={item.image}
                alt={"blumenit" + item.title}
              />
              <Box>
                <H4 lineHeight={1.3}>{item.title}</H4>
                <Span color="gray.600" fontSize={14}>
                  {item.description}
                </Span>
              </Box>
            </ServiceItem>
          );
        })}
      </StyledFlexBox>
    </Container>
  );
};

export default ServiceList;
