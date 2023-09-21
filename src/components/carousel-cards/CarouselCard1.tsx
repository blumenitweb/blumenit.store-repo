// import FlexBox from "@component/FlexBox";
import React from "react";
// import Button from "../buttons/Button";
import Typography from "../Typography";
import { StyledCarouselCard1 } from "./CarouselCardStyle";

export interface CarouselCard1Props {}

const CarouselCard1: React.FC<any> = (item) => {
  return (
    <StyledCarouselCard1>
      <div
        className="image-holder"
        style={{
          backgroundImage: `url(${item?.item?.image && item?.item?.image})`,
          // width: "100%",
          // height: "368px",
          // backgroundRepeat: "no-repeat",
          // backgroundSize: "cover",
          // backgroundPosition: "center center",
          // backgroundAttachment:"fixed",
        }}
      >
        <div>
        <h1 className="title">{item?.item?.bold_text && item?.item?.bold_text}</h1>
          <Typography color="white" mb="1.35rem" ml="30px">
          {item?.item?.small_text && item?.item?.small_text}
          </Typography>
          {/* <Button
          className="button-link"
          variant="contained"
          color="primary"
          p="1rem 1.5rem"
        >
          Visit Collections
        </Button> */}
        </div>
      </div>

      {/* <div className="image-holder">
        <img
          src="/assets/images/Header_poster.png"
          alt="apple-watch-1"
        />
      </div> */}
    </StyledCarouselCard1>
  );
};

export default CarouselCard1;
