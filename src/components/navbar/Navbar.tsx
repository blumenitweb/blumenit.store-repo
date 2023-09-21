// import Badge from "@component/badge/Badge";
// import Box from "@component/Box";
// import Card from "@component/Card";
import Grid from "@component/grid/Grid";
 // import MenuItem from "@component/MenuItem";
// import navbarNavigations from "@data/navbarNavigations";
import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { logoutAction } from "@redux/reducers/authReducer";
// import { color } from "styled-system";
import Button from "../buttons/Button";
import Categories from "../categories/Categories";
import Container from "../Container";
import FlexBox from "../FlexBox";
import Icon from "../icon/Icon";
// import NavLink from "../nav-link/NavLink";
import Typography from "../Typography";
import { StyledNavbar } from "./NavbarStyle";

export interface NavbarProps {
  navListOpen?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ navListOpen }) => {
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const dispatch = useDispatch();
  const logoutHandler = () => {
    dispatch(logoutAction());

    toast(`Logout successful!`, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  return (
    <>
      <StyledNavbar>
        <Container
          display="flex"
          justifyContent="space-between"
          alignItems="left"
          height="100%"
        >
          <Categories open={navListOpen}>
            <Button
              width="400px"
              height="400px"
              bg="#F26623"
              pr="145px"
              variant="text"
              // color="white"
            >
              <Typography style={{fontSize:"18px"}}  color="#FFFFFF">☰</Typography>


               <Typography
                fontWeight="600"
                textAlign="left"
                flex="1 1 0"
                ml="10px"
                color="white"
                fontSize="16px"
              >
                Categories
              </Typography>
              {/* <Icon className="dropdown-icon" variant="small">
              chevron-right
            </Icon> */}
            </Button>
            
          </Categories>
          <Typography  className="gamingButton" >
           <a href="/gaming">
            <div
              className="button-link"
              style={{
                display: "flex",
                 alignItems: "center",
                padding: "0.6rem 1.5rem",
                marginBottom: "1.25rem",
                color: "#fcfcfc",
                borderRadius: "5px",
                background:
                  "linear-gradient(rgb(44, 93, 170) 15%, rgb(28, 116, 187) 65%, rgb(57, 181, 74) 115%)",
              }}
            >
              Gaming
            </div>
          </a>

        </Typography>
        
         
         
          <div className="desktop-nav">
            <Grid container spacing={6}>
              <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
                <FlexBox   mt="1.25rem" mr="0.85rem">
                  <a  href="/b2b-sales">B2B Sales</a>
                </FlexBox>
              </Grid>
              <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
                <FlexBox   mt="1.25rem" mr="0.85rem">
                  <a href="/corporate">Corporate</a>
                </FlexBox>
              </Grid>
              
              <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
                <FlexBox   mt="1.25rem" mr="0.85rem">
                  <a href="/product-offer">Best Deals</a>
                </FlexBox>
              </Grid>

              <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
                <FlexBox   mt="1.25rem" mr="0.85rem">
                  <a href="/brands">Brands</a>
                </FlexBox>
              </Grid>
              <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
                <FlexBox   mt="1.25rem" mr="0.85rem">
                  <a href="/blogs"> Blog</a>
                </FlexBox>
              </Grid>
              {/* <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
                <FlexBox fontWeight="bold" mt="1.25rem" mr="0.85rem">
                  <a href="#">Career</a>
                </FlexBox>
              </Grid> */}
              <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
                <FlexBox   mt="1.25rem" mr="0.85rem">
                  <a href="/contact-us">Contact Us</a>
                </FlexBox>
              </Grid>
            </Grid>
          </div>
 
          <FlexBox>
            
              {/* <Icon style={{
                marginRight: "5px",
                marginBottom: "8px",
                height:"18px",
                color: "white",
              }}>loginuser</Icon> */}
              {!isLoggedIn ? (
                <a href="/login">
                <Button
                className="button-link"
                variant="contained"
                p="1rem 1rem"
                mb="1.25rem"
                bg="#1CAB8F"
                mx="10px"
              >
                <img
                src="/assets/images/login.png"
                height="18px"
                style={{
                  marginRight: "5px",
                }}
              />
                <a
                  href="/login"
                  style={{
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#fcfcfc",
                  }}
                >
                  Login
                  
                </a>
                </Button>
                </a>
              ) : (
                <a onClick={logoutHandler}>
                <Button
                className="button-link"
                variant="contained"
                p="1rem 0.78rem"
                mb="1.25rem"
                bg="#1CAB8F"
                mx="10px"
              >
                <img
                src="/assets/images/login.png"
                height="18px"
                style={{
                  marginRight: "5px",
                }}
              />
                
                <a
                   style={{
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#fcfcfc",
                  }}
                >  
                  Logout
                </a>
                </Button>
                </a>

              )}
            
          
          <a href="/pc-builder">
            <Button
              className="button-link"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1rem .85rem",
                marginBottom: "1.25rem",

                borderRadius: "5px",
                background:
                  "linear-gradient(180deg, #2647EC 40%, #9543E6 100%)",
              }}
            >
              {/* <img
              src="/assets/images/PCbuild.png"
              height="18px"
              
            /> */}
              <Icon
                style={{
                  marginRight: "5px",
                  marginBottom: "8px",
                  height: "18px",
                  color: "white",
                }}
              >
                PCbuild
              </Icon>
              <a
                href="/pc-builder"
                style={{
                  fontSize: "12px",
                  fontWeight: "500",
                  color: "#fcfcfc",
                }}
              >
               Gaming PC Builder
              </a>
            </Button>
          </a>
           
          </FlexBox>
        </Container>
      </StyledNavbar>
      
    </>
  );
};

export default Navbar;
