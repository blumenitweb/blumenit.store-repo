import { FC } from "react";
import styled from "styled-components";
import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import Container from "@component/Container";
import { theme } from "@utils/theme";
import Image from "@component/Image";

// styled components
const Wrapper = styled(Box)<{ $img: string }>(({ $img }) => ({
  rowGap: "1rem",
  padding: "3rem",
  display: "flex",
  flexWrap: "wrap",
  columnGap: "4rem",
  alignItems: "center",
  backgroundSize: "cover",
  backgroundPosition: "center center",
  backgroundImage: $img,
  // ":hover": { "& .offer": { transform: "rotate(-15deg) scale(1.1)" } },
}));

const OfferBox = styled(FlexBox)({
  width: 140,
  height: 140,
  color: "#fff",
  borderRadius: "50%",
  textAlign: "center",
  alignItems: "center",
  transition: "all 0.3s",
  justifyContent: "center",
  transform: "rotate(-15deg)",
  border: `2px solid ${theme.colors.gray[600]}`,
});

const OfferBanner: FC<{ img: string }> = ({ img }) => {
  return <Image src={img} height={"auto"} width={"100%"} />;
};

export default OfferBanner;
