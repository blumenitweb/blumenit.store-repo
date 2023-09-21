import Box from "@component/Box";
import { useRouter } from "next/router";
import React, { Fragment } from "react";
import { useAppSelector } from "@redux/hooks";
import { wishlistState } from "@redux/reducers/productReducer";
import FlexBox from "../FlexBox";
import Icon from "../icon/Icon";
import Typography from "../Typography";
import {
  DashboardNavigationWrapper,
  StyledDashboardNav,
} from "./DashboardStyle";


const CustomerDashboardNavigation = () => {
  const wishList = useAppSelector(wishlistState);
  const { pathname } = useRouter();

  return (
    <DashboardNavigationWrapper px="0px" pb="1.5rem" color="gray.900">
      {linkList.map((item) => (
        <Fragment key={item.title}>
          <Typography p="26px 30px 1rem" color="text.muted" fontSize="12px">
            {item?.title==="ACCOUNT SETTINGS"? "ACCOUNT SETTINGS" : (<a href={item?.url}>{item.title}</a>)}
          </Typography>
          {item.list.map((item) => (
            <StyledDashboardNav
              isCurrentPath={pathname.includes(item.href)}
              href={item.href}
              key={item.title}
              px="1.5rem"
              mb="1.25rem"
            >
              <FlexBox alignItems="center">
                <Box className="dashboard-nav-icon-holder">
                  <Icon variant="small" defaultcolor="currentColor" mr="10px">
                    {item.iconName}
                  </Icon>
                </Box>
                <span>{item.title}</span>
              </FlexBox>
              {item.title === "Wishlist" ? (
                <span className="wishlist-count">{wishList?.length || 0 }</span>
              ):(
                <span>{item?.count}</span>
              )}
            </StyledDashboardNav>
          ))}
        </Fragment>
      ))}
    </DashboardNavigationWrapper>
  );
};

const linkList = [
  {
    title: "DASHBOARD",
    url: "/profile",
    list: [
      {
        href: "/orders",
        title: "Purchase History",
        iconName: "bag",
        // count: 5,
      },
      {
        href: "/wish-list",
        title: "Wishlist",
        iconName: "heart",
        count: 0,
      },
      {
        href: "/support-tickets",
        title: "Support Tickets",
        iconName: "customer-service",
        // count: 1,
      },
    ],
  },
  {
    title: "ACCOUNT SETTINGS",
    // url:"/profile",
    list: [
      // {
      //   href: "/profile",
      //   title: "Profile Info",
      //   iconName: "user",
      //   count: 3,
      // },
      {
        href: "/profile/edit",
        title: "Manage Profile",
        iconName: "user",
        // count: 3,
      },
      {
        href: "/address",
        title: "Addresses",
        iconName: "pin",
        // count: 16,
      },
      // {
      //   href: "/payment-methods",
      //   title: "My Wallet",
      //   iconName: "credit-card",
      //   // count: 4,
      // },
    ],
  },
];

export default CustomerDashboardNavigation;
