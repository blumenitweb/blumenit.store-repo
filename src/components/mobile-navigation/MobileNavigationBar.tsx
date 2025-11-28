// import { Chip } from "@component/Chip";
import FlexBox from "@component/FlexBox";
import { Tiny } from "@component/Typography";
import React from "react";
import { useAppSelector } from "@redux/hooks";
import { selectCart } from "@redux/reducers/cartReducer";
import useWindowSize from "../../hooks/useWindowSize";
import Icon from "../icon/Icon";
import NavLink from "../nav-link/NavLink";
import StyledMobileNavigationBar from "./MobileNavigationBar.style";
import Badge from "@mui/material/Badge";

const MobileNavigationBar: React.FC = () => {
  const width = useWindowSize();
  const cartList = useAppSelector(selectCart);

  return (
    width <= 900 && (
      <StyledMobileNavigationBar>
        {list.map((item) => (
          <NavLink className="link" href={item.href} key={item.title}>
<Badge
  badgeContent={item.title === "Cart" ? cartList.length : 0}
  invisible={item.title !== "Cart" || cartList.length === 0}
  sx={{
    "& .MuiBadge-badge": {
      backgroundColor: "#F73F00",
      color: "white",
      fontWeight: 600,
    },
  }}
>
  <Icon className="icon" variant="small">
    {item.icon}
  </Icon>
</Badge>
            {item.title}
          </NavLink>
        ))}
      </StyledMobileNavigationBar>
    )
  );
};

const list = [
  {
    title: "Home",
    icon: "home",
    href: "/",
  },
  {
    title: "Category",
    icon: "category",
    href: "/mobile-category-nav",
  },
  {
    title: "Cart",
    icon: "bag",
    href: "/cart",
  },
  {
    title: "Account",
    icon: "user-2",
    href: "/profile",
  },
];

export default MobileNavigationBar;
