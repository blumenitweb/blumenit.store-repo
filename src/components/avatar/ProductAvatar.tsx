import React from "react";
import { BorderProps, ColorProps } from "styled-system";
import VariantImage from "@component/VariantImage";
import ProductAvatarStyle from "./ProductAvatarStyle";

export interface ProductAvatarProps extends BorderProps, ColorProps {
  src?: string;
  size?: number;
  children?: any;
  [key: string]: any;
}

const ProductAvatar: React.FC<ProductAvatarProps> = ({
  src,
  size = 48,
  children,
  ...props
}) => {
  return (
    <ProductAvatarStyle size={size} {...props}>
      {src ? (
        // Small gallery thumbnail: the 160px variant covers it at any screen density.
        <VariantImage
          src={src}
          variantSizes={[160]}
          sizes={`${size}px`}
          alt="Product thumbnail"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
        />
      ) : (
        children && <span>{children}</span>
      )}
    </ProductAvatarStyle>
  );
};

export default ProductAvatar;
