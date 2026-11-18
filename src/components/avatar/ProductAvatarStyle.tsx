import styled from "styled-components";
import {
  border,
  BorderProps,
  color,
  ColorProps,
  space,
  SpaceProps,
} from "styled-system";

interface ProductAvatarStyleProps extends BorderProps, ColorProps, SpaceProps {
  size: number;
}

const ProductAvatarStyle = styled.div<ProductAvatarStyleProps>`
  position: relative;
  display: block;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  min-width: ${(props) => props.size}px;
  overflow: hidden;
  border-radius: ${(props) => props.size}px;

  ${color}
  ${space}
  ${border}
`;

export default ProductAvatarStyle;