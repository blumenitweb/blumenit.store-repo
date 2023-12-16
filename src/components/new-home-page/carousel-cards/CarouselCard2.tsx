import { FC } from "react";
import styled from "styled-components";
import Box from "@component/Box";
import { theme } from "@utils/theme";
import { deviceSize } from "@utils/constants";
import { H1, H4, Paragraph, Span } from "@component/Typography";

// custom styled components
const CardWrapper = styled(Box)<{ img: string; mode: string }>(
  ({ img, mode }) => ({
    minHeight: 322,
    maxHeight: 322,
    display: "flex",
    alignItems: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundImage: `url(${img})`,
    backgroundColor: mode === "dark" ? "#000" : "#fff",
    color: mode === "light" ? theme.colors.secondary.main : "#fff",
    [`@media(max-width: ${deviceSize.md}px)`]: {
      // padding: 0,
      // textAlign: "center",
      // backgroundImage: "none",
      minHeight: 200,
      objectFit: "contain",
      backgroundSize: "100% 100%",
      backgroundColor: "transparent",
      // justifyContent: "center",
    },
  })
);

// ===============================================================
type CarouselCard2Props = {
  title: string;
  bgImage?: string;
  subTitle?: string;
  mode?: "dark" | "light";
};
// ===============================================================

const CarouselCard2: FC<CarouselCard2Props> = ({
  bgImage,

  mode = "dark",
}) => {
  return <CardWrapper img={bgImage as string} mode={mode}></CardWrapper>;
};

export default CarouselCard2;
