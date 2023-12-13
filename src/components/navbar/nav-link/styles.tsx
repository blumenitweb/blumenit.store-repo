import styled from "styled-components";
import systemCss from "@styled-system/css";
import { color, ColorProps, compose, space, SpaceProps } from "styled-system";

interface StyledNavLinkProps {
  className?: string;
  isCurrentRoute?: boolean;
  [key: string]: unknown;
}

const StyledNavLink = styled.span<StyledNavLinkProps & SpaceProps & ColorProps>(
  ({ isCurrentRoute, theme }) =>
    systemCss({
      position: "relative",
      transition: "all 150ms ease-in-out",
      // color: isCurrentRoute ? theme.colors.primary.main : "auto",
      color: isCurrentRoute ? "#F73F00" : "auto",
      "&:hover": {
        // color: `${theme.colors.primary.main} !important`,
        color: `#F73F00 !important`,
      },
      "& svg path": {
        fill: isCurrentRoute ? theme.colors.primary.main : "auto",
      },
      "& svg polyline, svg polygon": {
        color: isCurrentRoute ? theme.colors.primary.main : "auto",
      },
    }),
  compose(space, color)
);

export default StyledNavLink;
