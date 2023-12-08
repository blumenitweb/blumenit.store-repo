import { ButtonHTMLAttributes, FC } from "react";
import { SpaceProps } from "styled-system";
import StyledIcon from "./styles";
import { colorOptions } from "interfaces";

export interface IconProps {
  size?: string;
  children: string;
  transform?: string;
  color?: colorOptions;
  variant?: "small" | "medium" | "large";
  defaultcolor?: "currentColor" | "auto";
}

type ComponentProps = IconProps & SpaceProps & ButtonHTMLAttributes<IconProps>;

const Icon: FC<ComponentProps> = ({
  variant = "medium",
  defaultcolor = "currentColor",
  children,
  ...props
}) => {
  return (
    // @ts-ignore
    <StyledIcon
      src={`/assets/images/icons/${children}.svg`}
      fallback={() => <span>{children?.trim()}</span>}
      variant={variant}
      // defaultcolor="currentColor"
      defaultcolor={defaultcolor}
      {...props}
    />
  );
};

export default Icon;
