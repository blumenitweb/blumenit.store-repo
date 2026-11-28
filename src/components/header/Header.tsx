import IconButton from "@component/buttons/IconButton";
import Hidden from "@component/hidden/Hidden";
import Image from "@component/Image";
import Link from "next/link";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { logoutAction } from "@redux/reducers/authReducer";
import { selectCart } from "@redux/reducers/cartReducer";
import { compareState } from "@redux/reducers/productReducer";
import { wishlistState } from "@redux/reducers/productReducer";
import { generateEventId,pushToDataLayer } from "lib/gtm";
// import { useSelector } from "react-redux";
// import Box from "../Box";
import Categories from "../categories/Categories";
import Container from "../Container";
import FlexBox from "../FlexBox";
import Icon from "../icon/Icon";
import MiniCart from "../mini-cart/MiniCart";
import SearchBox from "../search-box/SearchBox";
// import Login from "../sessions/Login";
import Sidenav from "../sidenav/Sidenav";
import { Tiny } from "../Typography";
import StyledHeader from "./HeaderStyle";
// import UserLoginDialog from "./UserLoginDialog";
import { Div, MobileNav } from "./HeaderStyle";

type HeaderProps = {
  isFixed?: boolean;
  className?: string;
};

const Header: React.FC<HeaderProps> = ({ isFixed, className }) => {
  const [open, setOpen] = useState(false);
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  // const homeinfo = JSON.parse(localStorage.getItem("HomeInfo"));
  const homeinfo = useAppSelector((state: any) => state.homeData.homeInfo);
  const dispatch = useDispatch();
  const logoutHandler = () => {
    dispatch(logoutAction());

    toast(`Logout successful!`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };
  const toggleSidenav = () => setOpen(!open);
  const cartList = useAppSelector(selectCart);
  const compareList = useAppSelector(compareState);
  const wishList = useAppSelector(wishlistState);

  const link = `https://api.whatsapp.com/send?phone=$+971559398974`;

  const emaiLlink = `https://mail.google.com/mail/?view=cm&fs=1&to=connect@blumenit.com&su=SUBJECT&body=BODY`;

  const cartHandle = (
    <FlexBox mx={2} alignItems="flex-start">
      <IconButton bg="#f3f5f9" p="11px" style={{ borderRadius: "100%" }} aria-label="Open cart">
        <Icon size="20px">bag</Icon>
      </IconButton>

      {!!cartList.length && (
        <FlexBox
          borderRadius="300px"
          bg="error.main"
          px="5px"
          py="2px"
          alignItems="center"
          justifyContent="center"
          ml="-1rem"
          mt="-9px"
        >
          <Tiny color="white" fontWeight="600">
            {cartList.length}
          </Tiny>
        </FlexBox>
      )}
    </FlexBox>
  );

  return (
    <StyledHeader className={className}>
      <Container
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        height="100%"
      >
        <FlexBox className="logo" alignItems="center" mr="4rem">
          <Link href="/">
            <a>
              <Image src={"/assets/images/brands/logo.png"} alt="logo" />
            </a>
          </Link>

          {isFixed && (
            <div className="category-holder">
              <Categories>
                <FlexBox color="text.hint" alignItems="center" ml="1rem">
                  <Icon>categories</Icon>
                  <Icon>arrow-down-filled</Icon>
                </FlexBox>
              </Categories>
            </div>
          )}
        </FlexBox>

        <FlexBox flex="1 1 0">
          <SearchBox />
        </FlexBox>

        <Hidden down="md">
          <FlexBox className="header-center" alignItems="center">
            <IconButton
              ml="0.5rem"
              bg="#f3f5f9"
              p="7px"
              style={{ borderRadius: "100%" }}
              aria-label={isLoggedIn ? "My account" : "Log in"}
            >
              {!isLoggedIn ? (
                <Link href="/login">
                  <a aria-label="Log in">
                    <Icon size="28px">user</Icon>
                  </a>
                </Link>
              ) : (
                <Link href="/profile">
                  <a aria-label="My account">
                    <Icon size="28px">user</Icon>
                  </a>
                </Link>
              )}
            </IconButton>
            <Link href="/wish-list">
              <FlexBox ml="0.5rem" alignItems="flex-start">
                <IconButton
                  bg="#f3f5f9"
                  p="11px"
                  style={{ borderRadius: "100%" }}
                  aria-label="Wishlist"
                >
                  <Icon size="20px">heart</Icon>
                </IconButton>

                {!!wishList.length && (
                  <FlexBox
                    borderRadius="300px"
                    bg="error.main"
                    px="5px"
                    py="2px"
                    alignItems="center"
                    justifyContent="center"
                    ml="-1rem"
                    mt="-9px"
                  >
                    <Tiny color="white" fontWeight="600">
                      {wishList.length}
                    </Tiny>
                  </FlexBox>
                )}
              </FlexBox>
            </Link>

            <Link href="/product-compare">
              <FlexBox ml="0.5rem" alignItems="flex-start">
                <IconButton
                  bg="#f3f5f9"
                  p="11px"
                  style={{ borderRadius: "100%" }}
                  aria-label="Compare products"
                >
                  <Icon size="20px">compareIcon</Icon>
                </IconButton>

                {!!compareList.length && (
                  <FlexBox
                    borderRadius="300px"
                    bg="error.main"
                    px="5px"
                    py="2px"
                    alignItems="center"
                    justifyContent="center"
                    ml="-1rem"
                    mt="-9px"
                  >
                    <Tiny color="white" fontWeight="600">
                      {compareList.length}
                    </Tiny>
                  </FlexBox>
                )}
              </FlexBox>
            </Link>

            <Sidenav
              handle={cartHandle}
              open={open}
              width={380}
              toggleSidenav={toggleSidenav}
            >
              <MiniCart toggleSidenav={toggleSidenav} />
            </Sidenav>
          </FlexBox>
        </Hidden>

        <Hidden up="md">
          <FlexBox
            style={{
              position: "relative",
              // left: "-20%",
            }}
          >
            <IconButton ml="3rem" bg="#f3f5f9" p="14px" aria-label="Wishlist">
              <a href="/wish-list" aria-label="Wishlist">
                <Icon size="14px">heart</Icon>
              </a>
            </IconButton>
            {!!wishList.length && (
              <FlexBox
                borderRadius="300px"
                bg="error.main"
                px="5px"
                height="20px"
                alignItems="center"
                justifyContent="center"
                ml="-1rem"
                mt="-8px"
              >
                <Tiny color="white" fontWeight="600">
                  {wishList.length}
                </Tiny>
              </FlexBox>
            )}
            <Sidenav
              handle={cartHandle}
              open={open}
              width={380}
              toggleSidenav={toggleSidenav}
            >
              <MiniCart toggleSidenav={toggleSidenav} />
            </Sidenav>

            <>
              <MobileNav>
                <Div className="navbar">
                  <Div className="dropdown">
                    <button className="dropbtn" aria-label="Open menu">
                      <Icon style={{ color: "black" }}>categoryIcon</Icon>

                      <i className="fa fa-caret-down"></i>
                    </button>
                    <Div className="dropdown-content">
                      <FlexBox>
                        <>
                          <Link href="/product-compare">Compare </Link>

                          {!!compareList.length && (
                            <FlexBox mt={2} size="15px">
                              <Tiny color="red" fontSize={16} fontWeight="600">
                                {compareList.length}
                              </Tiny>
                            </FlexBox>
                          )}
                        </>
                      </FlexBox>

                      <FlexBox>
                        <>
                          <Link href="/wish-list">WishList</Link>

                          {!!wishList.length && (
                            <FlexBox mt={2} size="15px">
                              <Tiny color="red" fontSize={16} fontWeight="600">
                                {wishList.length}
                              </Tiny>
                            </FlexBox>
                          )}
                        </>
                      </FlexBox>
                      <Link href="/gaming">Gaming</Link>
                      <Link href="/about">About Us</Link>
                      <Link href="/corporate">Corporate</Link>
                      <Link href="/brands">Brands</Link>
                      <Link href="/blogs">Blog</Link>
                      <Link href="/product-offer">Best Deals</Link>

                      {/* <Link href="#">Career</Link> */}
                      <Link href="/contact-us">Contact Us</Link>
                      {/* <Link href="/pc-builder">Gaming PC Builder</Link> */}

                      {!isLoggedIn ? (
                        <Link href="/login">Login</Link>
                      ) : (
                        <>
                          <Link href="/profile">Profile</Link>
                          <a onClick={logoutHandler}>Logout</a>
                        </>
                      )}
                    </Div>
                  </Div>
                </Div>
              </MobileNav>
            </>
          </FlexBox>
        </Hidden>


      </Container>
    </StyledHeader>
  );
};

export default Header;
