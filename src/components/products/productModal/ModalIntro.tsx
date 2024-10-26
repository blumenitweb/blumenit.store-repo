// import { useAppContext } from "@context/app/AppContext";
// import { CartItem } from "@reducer/cartReducer";
// import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CSSProperties } from "styled-components";
import { CardProps } from "@component/Card";
import styled from "@emotion/styled";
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

const ModalIntro: React.FC<ProductCard1Props> = ({
  id,
  imgUrl,
  title,
}) => {
 
  return (
    <div>
      <div className="image-holder">
          <a>
              <ModalImage
                  style={{ objectFit: "contain" }}

                  className="style"
                  src={imgUrl}
                  alt={title}
                  width="100%"

              />
          </a>
        {/*<Link href={`/brands/${id}`}>
          <a>
            <ModalImage
            style={{ objectFit: "contain" }}

               className="style"
              src={imgUrl}
              alt={title}
              width="100%"
 
            />
          </a>
        </Link>*/}
      </div>
    </div>
  );
};

ModalIntro.defaultProps = {
  id: "324321",
  imgUrl: "/assets/images/products/macbook.png",
};


export const ModalImage=styled.img`
 height:450px;

 @media screen and (max-width: 750px) {
    height:250px;


`

export default ModalIntro;
