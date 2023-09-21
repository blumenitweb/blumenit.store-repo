import React from "react";
import Typography from "../Typography";
import { StyledCarouselCard1CAT } from "./CarouselCardStyle";

export interface CarouselCard1Props {}

const CarouselCardCAT: React.FC<any> = (item) => {
  return (
    <StyledCarouselCard1CAT>
      <div
      className="image-holder"
      style={{
        backgroundImage: `url(${item?.item?.image && item?.item?.image})`,
        // width: "100%",
        // height: "320px",
        // backgroundRepeat: "no-repeat",
        // backgroundSize: "cover",
        // backgroundPosition: "center",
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
    </StyledCarouselCard1CAT>
  );
};

export default CarouselCardCAT;
