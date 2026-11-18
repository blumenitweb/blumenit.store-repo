import React from "react";
import { BorderProps, ColorProps } from "styled-system";
import StyledAvatar from "./AvatarStyle";
import VariantImage from "@component/VariantImage";
import { VariantSize } from "lib/imageVariants";

export interface AvatarProps extends BorderProps, ColorProps {
  src?: string;
  size?: number;
  children?: any;
  /** Use resized CDN variants (with fallback to the original). Omit for plain <img>. */
  variantSizes?: readonly VariantSize[];
  [key: string]: any;
}

const Avatar: React.FC<AvatarProps> = ({ src, size, children, variantSizes, ...props }) => {
  return (
    <StyledAvatar size={size} {...props}>
      {src && variantSizes && (
        <VariantImage src={src} variantSizes={variantSizes} sizes={`${size}px`} alt="avatar" />
      )}
      {src && !variantSizes && <img src={src} alt="avatar" />}
      {!src && children && <span>{children}</span>}
    </StyledAvatar>
  );
};

Avatar.defaultProps = {
  size: 48,
};

export default Avatar;
