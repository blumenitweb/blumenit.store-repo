import { cloneElement, useEffect, useRef, useState } from "react";
import styled, { CSSProperties, css } from "styled-components";
import { variant } from "styled-system";

interface MenuProps {
  direction?: "left" | "right";
  handler: any;
  children: any;
  className?: string;
  style?: CSSProperties;
}

const StyledMenu = styled.div<{ direction: string }>`
  position: relative;

  .menu-item-holder {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    min-width: 200px;
    position: absolute;
    border-radius: 6px;
    top: calc(100% + 0.5rem);
    background-color: ${(props) => props.theme?.body?.paper || "#ffffff"};
    box-shadow: ${(props) =>
      props.theme.shadows[3] || "0 6px 12px rgba(0, 0, 0, 0.16)"};
    z-index: 100;
  }
`;
variant({
  prop: "direction",
  variants: {
    left: {
      ".menu-item-holder": {
        left: 0,
        right: "auto",
      },
    },
    right: {
      ".menu-item-holder": {
        left: "auto",
        right: 0,
      },
    },
  },
});

const Menu: React.FC<MenuProps> = ({
  handler,
  children,
  direction,
  ...props
}) => {
  const [show, setShow] = useState(false);
  const popoverRef = useRef(show);
  popoverRef.current = show;

  const handleDocumentClick = () => {
    if (popoverRef.current) setShow(false);
  };

  const togglePopover = (e) => {
    e.stopPropagation();
    setShow(!show);
  };

  useEffect(() => {
    window.addEventListener("click", handleDocumentClick);
    return () => {
      window.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  return (
    <StyledMenu direction={direction} {...props}>
      {cloneElement(handler, { onClick: togglePopover })}
      {show && <div className="menu-item-holder">{children}</div>}
    </StyledMenu>
  );
};

Menu.defaultProps = {
  direction: "left",
};

export default Menu;
