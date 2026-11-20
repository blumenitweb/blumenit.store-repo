import { ReactSVG } from "react-svg";
import styled, { css } from "styled-components";
import { color, compose, space, variant } from "styled-system";
import { IconProps } from "./Icon";

// Size rules shared by both renderers. In both, the outer element is a <div>
// wrapper and the inner <div> carries the size:
//   react-svg:  <div wrapper><div><svg/></div></div>
//   mask:       <div wrapper><div style="mask:url(icon.svg)"/></div>
const sizeVariants = ({ size }) =>
  variant({
    prop: "variant",
    variants: {
      small: {
        div: {
          width: size || "1.25rem",
          height: size || "1.25rem",
        },
      },
      medium: {
        div: {
          width: size || "1.5rem",
          height: size || "1.5rem",
        },
      },
      large: {
        div: {
          width: size || "2rem",
          height: size || "2rem",
        },
      },
    },
  });

const StyledIcon = styled(ReactSVG)<IconProps>(
  ({ color, size, transform, defaultcolor }) =>
    css({
      svg: {
        width: "100%",
        height: "100%",
        transform,

        path: {
          fill: color ? `${color}.main` : defaultcolor,
        },
        polyline: {
          color: color ? `${color}.main` : defaultcolor,
        },
        polygon: {
          color: color ? `${color}.main` : defaultcolor,
        },
      },

      div: {
        display: "flex",
        width: size,
        height: size,
      },
    }),
  sizeVariants,
  compose(color, space)
);

/**
 * Server-rendered icon: the SVG file is used as a CSS mask over a solid color,
 * so it paints with the first HTML instead of after a JS fetch. Only used for
 * single-color, fill-only icons (see MASK_ICONS), where it looks the same as
 * the react-svg version: the same color the react-svg version gives to paths.
 */
export const MaskIcon = styled.div<IconProps & { $src: string }>(
  ({ size, transform, defaultcolor, $src }) =>
    css({
      div: {
        display: "flex",
        width: size,
        height: size,
        transform,
        // Same color react-svg gives paths when no `color` prop is set
        // (Icon only uses the mask in that case).
        backgroundColor: defaultcolor,
        WebkitMask: `url("${$src}") center / contain no-repeat`,
        mask: `url("${$src}") center / contain no-repeat`,
      },
    }),
  sizeVariants,
  compose(color, space)
);

export default StyledIcon;
