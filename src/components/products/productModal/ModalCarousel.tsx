import React, { useEffect, useState } from "react";
import useWindowSize from "../../../hooks/useWindowSize";
import Carousel from "../../carousel/Carousel";
//  import Button from "@component/buttons/Button";
import Card from "@component/Card";
import ModalIntro from "./ModalIntro";
import FlexBox from "@component/FlexBox";
import { Paragraph } from "@component/Typography";
import styled from "@emotion/styled";
import { SingleProductProps } from "@redux/types/apiProps";
const ModalCarousel: React.FC<SingleProductProps> = ({ ...product }) => {
  const [visibleSlides, setVisibleSlides] = useState(4);
  const width = useWindowSize();
  // const [open, setOpen] = useState(false);

  // const toggleDialog = () => {
  //   setOpen(!open);
  // };

  useEffect(() => {
    if (width < 500) setVisibleSlides(2);
    else if (width < 650) setVisibleSlides(1);
    else if (width < 950) setVisibleSlides(1);
    else setVisibleSlides(1);
  }, [width]);

  return (
    <div>
      <div>
        <ModalStyle>
          <Carousel
            totalSlides={product.product_images.length}
            visibleSlides={visibleSlides}
          >
            {product.product_images.map((item) => (
              <Card>
                {/* <Button onClick={toggleDialog} style={{float:"right",padding:"30px 30px 10px 10px "}}>X</Button> */}
                <Card padding="10%" width="100%">
                  <ModalIntro imgUrl={item.file} />
                </Card>
                <FlexBox justifyContent=" ">
                  <Paragraph
                    padding="15px"
                    width="100%"
                    color="#ffff"
                    bg="#012147"
                  >
                    {product.title}
                  </Paragraph>
                  {/* <Paragraph padding="15px" width="30%" color="#ffff" bg="#012147">1 of 3</Paragraph> */}
                </FlexBox>
              </Card>
            ))}
          </Carousel>
        </ModalStyle>
      </div>
    </div>
  );
};

// const productList = [
//   {
//     imgUrl: "/assets/images/products/headphone.png",
//   },
//   {
//     imgUrl: "/assets/images/products/hiclipart.com (16).png",
//   },
//   {
//     imgUrl: "/assets/images/products/hiclipart.com (18).png",
//   },

// ];

const ModalStyle = styled.div`
  width: 700px;
  @media screen and (max-width: 750px) {
    width: 300px;
  }
`;

export default ModalCarousel;
