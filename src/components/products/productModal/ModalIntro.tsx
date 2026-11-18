// import { useAppContext } from "@context/app/AppContext";
// import { CartItem } from "@reducer/cartReducer";
// import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CSSProperties } from "styled-components";
import { CardProps } from "@component/Card";
import styled from "@emotion/styled";
import VariantImage from "@component/VariantImage";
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
                  // Zoom view: up to ~900px wide on desktop, full width on phones.
                  variantSizes={[800, 1200]}
                  defaultSize={1200}
                  sizes="(max-width: 750px) 100vw, 900px"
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


export const ModalImage = styled(VariantImage)`
  height: 450px;

  @media screen and (max-width: 750px) {
    height: 250px;
  }
`;

export default ModalIntro;
