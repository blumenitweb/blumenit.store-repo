import React, { ButtonHTMLAttributes } from "react";
import { SpaceProps } from "styled-system";
import { colorOptions } from "../../interfaces";
import StyledIcon, { MaskIcon } from "./IconStyle";
import { MASK_ICONS } from "./maskIcons";

export interface IconProps {
  size?: string;
  children: string;
  transform?: string;
  variant?: "small" | "medium" | "large";
  color?: colorOptions;
  defaultcolor?: "currentColor" | "auto";
}

/**
 * Icons from /public/assets/images/icons.
 *
 * Single-color icons (MASK_ICONS) render as a CSS mask: they are part of the
 * server HTML and paint immediately. Everything else uses react-svg, which
 * fetches and inlines the SVG after hydration (needed for multi-color icons,
 * strokes, defaultcolor="auto" and any `color` prop, which a mask can't match).
 */
const Icon: React.FC<
  IconProps & SpaceProps & ButtonHTMLAttributes<IconProps>
> = ({ children, ...props }: IconProps) => {
  const name = children?.trim();
  const src = `/assets/images/icons/${name}.svg`;

  // With a `color` prop, react-svg's fill is a theme path like "primary.main"
  // that the browser ignores, so the icon keeps its file's own colors; a mask
  // can't reproduce that, so those icons stay on react-svg.
  const useMask =
    MASK_ICONS.has(name) &&
    !props.color &&
    !!props.defaultcolor &&
    props.defaultcolor !== "auto";

  if (useMask) {
    return (
      <MaskIcon $src={src} {...(props as any)}>
        <div aria-hidden="true" />
      </MaskIcon>
    );
  }

  return (
    <StyledIcon
      src={src}
      fallback={() => <span>{name}</span>}
      {...props}
    />
  );
};

Icon.defaultProps = {
  variant: "medium",
  defaultcolor: "currentColor",
};

export default Icon;
