import React, { useEffect, useState } from "react";
import { useAppSelector } from "@redux/hooks";
// import BackgroundPoster from "@component/BackgroundPoster";
import Button from "@component/buttons/Button";
// import IconButton from "@component/buttons/IconButton";
import Image from "@component/Image";
import StyledSearchBox from "@component/search-box/SearchBoxStyle";
import TextField from "@component/text-field/TextField";
import { useRouter } from "next/dist/client/router";
import Link from "next/link";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import styled from "styled-components";
// import { getTheme } from "../../utils/utils";
import Box from "../Box";
import Container from "../Container";
import FlexBox from "../FlexBox";
import Grid from "../grid/Grid";
import Icon from "../icon/Icon";
import Typography, { Paragraph } from "../Typography";

// const StyledLink = styled.a`
//   position: relative;
//   display: block;
//   padding: 0.3rem 0rem;
//   color: white;
//   cursor: pointer;
//   border-radius: 4px;
//   font-size: 14px;
//   :hover {
//     color: ${getTheme("colors.gray.100")};
//   }
// `;

const Footer: React.FC = () => {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [customerService, setCustomerService] = useState([]);
  const [information, setInformation] = useState([]);

  const callApis = async () => {
    try {
      const [footer] = await Promise.all([
        fetch(`${API_BASE_URL}/footer-data/`),
      ]);

      const data: any = await footer.json();
      setCustomerService(data?.customer_service);
      setInformation(data?.info_pages);
    } catch (error) {
      console.log(error);
    }
  };


  useEffect(() => {
    callApis();
  }, []);

  const homeInfo = useAppSelector((state) => state.homeData.homeInfo);

  const emaiLlink = `https://mail.google.com/mail/?view=cm&fs=1&to=connect@blumenit.com&su=SUBJECT&body=BODY`;

  let date = new Date();
  const subscribeHandler = async (e) => {
    const request = await fetch(`${API_BASE_URL}/subscription/`, {
      method: "POST",
      body: JSON.stringify({
        email: e,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    // const response = await request.json();

    if (request.status === 201) {
      toast(`Subscribed successfully`, {
        type: "success",
        toastId: "subscribetoastid",
      });
    } else {
      const response = await request.json();
      toast(`${response.email}`, {
        type: "error",
        toastId: "subscribetoastid",
      });
    }
  };

  return (
    <>
      <link rel="stylesheet" type="text/css" href="../css/style.css" />
      <FooterTop style={{ overflowX: "hidden" }}>
        {/* <ToastContainer containerId="subscribetoastid" /> */}
        <Box bg="#0F3460">
          <Container color="white">
            <Box py="2rem" overflow="hidden">
              <Grid container spacing={6}>
                <Grid item lg={4} md={6} sm={12} xs={12}>
                  <Link href="/">
                    <a>
                      <Image
                          mb="1.25rem"
                          width="75%"
                          src={"/assets/images/brands/logo-light.png"}
                          alt="logo"
                      />
                    </a>
                  </Link>

                  <Paragraph mb="1.25rem" color="white" fontSize="16px">
                    {homeInfo[0]?.footer_description}
                  </Paragraph>
                  <Button
                      className="button-link"
                      variant="contained"
                      color="#ffffff"
                      p="1rem 1.5rem"
                      mb="1.25rem"
                      borderRadius="40px"
                      bg="#1E99F8"
                      // fontSize="15px"
                      // fontWeight="1000"
                      onClick={() => router.push("/about")}
                  >
                    More About
                  </Button>
                  {/* <AppStore /> */}
                </Grid>

                <Grid item lg={2} md={6} sm={6} xs={12}>
                  <Typography
                      fontWeight="600"
                      mb="1.25rem"
                      lineHeight="1"
                      // fontFamily="Montserrat"
                      fontSize="23px"
                  >
                    Information
                  </Typography>

                  <div className="footer-link">
                    <a href="/about" className="footer-text">
                      About Us
                    </a>
                    <a href="/faq" className="footer-text">
                      FAQ
                    </a>
                    <a href="/contact-us" className="footer-text">
                      Contact Us
                    </a>
                    <a href="/brands" className="footer-text">Brands</a>
                    <a href="/corporate" className="footer-text">Corporate</a>
                    <a href="/blogs" className="footer-text">Blogs</a>
                    <a href="/gaming" className="footer-text">Gaming</a>

                    {/*<a href="/" className="footer-text">
                      Help/ Online Service Support
                    </a>*/}
                    {/*<a href="/" className="footer-text">
                      Terms & Condition
                    </a>
                    <a href="/" className="footer-text">
                      Help/ Online Service Support
                    </a>*/}
                    {information.map((item, index) => (
                        <Link className={'footer-text'} key={index} href={`/informations?id=${item?.id}`}>
                          {item?.title}
                        </Link>
                    ))}
                  </div>
                </Grid>

                <Grid item lg={3} md={6} sm={6} xs={12}>
                  <Typography
                      fontSize="25px"
                      fontWeight="600"
                      mb="1.25rem"
                      lineHeight="1"
                  >
                    Customer Service
                  </Typography>

                  <div>
                    <a href={`/our-experts`} className="footer-text">
                      Meet Our Experts
                    </a>
                    {customerService.map((item, index) => (
                        <a key={index} href={`/customer-services/${item?.id}`} className="footer-text">
                          {item?.title}
                        </a>
                    ))}

                    {/*<Link href="/vendor-list">
                      <div
                          style={{
                            color: "white",
                            cursor: "pointer",
                            fontWeight: "Regular",
                            fontSize: "14px",
                            padding: "0.3rem 0",
                          }}
                      >
                        Vendors
                      </div>
                    </Link>*/}
                  </div>
                </Grid>

                <Grid item lg={3} md={6} sm={12} xs={12}>
                  <Typography
                      fontSize="25px"
                      AfontWeight="600"
                      mb="1.25rem"
                      lineHeight="1"
                  >
                    Contact info
                  </Typography>
                  <Typography py="0.3rem" color="gray.500">
                    <Grid container spacing={12}>
                      <Grid item lg={2} md={2} sm={2} xs={2} alignItems="center" className="footer-icon">
                        <img src="/assets/images/localtion.svg" alt="Location" />
                      </Grid>
                      <Grid item lg={10} md={10} sm={10} xs={10} className="footer-text">
                        <div
                            style={{
                              color: "white",
                              fontWeight: "Regular",
                              fontSize: "14px",
                            }}
                        >
Al Souq Al Kabeer Building 01, 
Office No: 36. SOUK AL KABEER, 
COMPUTER STREET. Bur Dubai. UAE                        </div>
                      </Grid>
                    </Grid>
                  </Typography>

                  <Typography py="0.3rem" mb="1rem" color="gray.500">
                    <Grid container spacing={12}>
                      <Grid item lg={2} md={2} sm={2} xs={2} alignItems="center" className="footer-icon">
                        <img src="/assets/images/phone.svg" alt="Phone" />
                      </Grid>
                      <Grid item lg={10} md={10} sm={10} xs={10} className="footer-text">
                        <a
                            href="tel:+971559398974"
                        >
                          <div
                              style={{
                                color: "white",
                                fontWeight: "Regular",
                                fontSize: "14px",
                              }}
                          >
                            +971559398974
                          </div>
                        </a>
                      </Grid>
                    </Grid>
                  </Typography>

                  <Typography py="0.3rem" color="gray.500">
                    <Grid container spacing={12}>
                      <Grid item lg={2} md={2} sm={2} xs={2} alignItems="center" className="footer-icon">
                        <img src="/assets/images/email.svg" alt="Email" />
                      </Grid>
                      <Grid item lg={10} md={10} sm={10} xs={10} className="footer-text">
                        <a
                            href={emaiLlink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                          <div
                              style={{
                                color: "white",
                                fontWeight: "Regular",
                                fontSize: "14px",
                              }}
                          >
                            connect@blumenit.com
                          </div>
                        </a>
                        Morning: 10AM–2PM, <br />
                        Evening: 5–10PM, <br />
                        GMT +4
                      </Grid>
                    </Grid>
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Container>
          <Typography
              style={{
                /*backgroundImage: "url(/assets/images/footer_poster.png)",*/
                height: "10%",
                width: "100%",
                backgroundPosition: "center",
                margin: "0 auto", // Added margin to center the component
              }}
              // justifyContent="center"
              // alignItems="center"
          >
            <Container pb="2rem" pt="2rem" color="white">
              <Grid container spacing={12}>
                <Grid item lg={4} md={6} sm={6} xs={12}>
                  <Typography
                      fontSize="33px"
                      fontWeight="Jost-Bold"
                      mb="1.25rem"
                      lineHeight="1"
                      color="white"
                  >
                    B2B
                  </Typography>
                  <Paragraph mb="1.25rem" color="gray.500" fontSize="15px">
                    If you want to get a better price. Please Subscribe your Email
                    below the Box.
                  </Paragraph>
                </Grid>

                <Grid
                    item
                    lg={4}
                    md={6}
                    sm={12}
                    xs={12}
                    style={{
                      padding: "3rem  1rem 0rem 1rem ",
                    }}
                >
                  <StyledSearchBox>
                    <TextField
                        className="search-field1"
                        placeholder="Your email address"
                        fullwidth
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <FlexBox alignItems="center">
                      <button
                          className="search-button1"
                          onClick={() => subscribeHandler(email)}
                      >
                        SUBSCRIBE
                      </button>
                    </FlexBox>
                  </StyledSearchBox>
                </Grid>

                <Grid item lg={4} md={6} sm={6} xs={12}>
                  <Typography fontSize="17px">Follow with us:</Typography>

                  <FlexBox mt={3} className="socialLogo">
                    <SocialLink href={homeInfo[0]?.facebook}>
                      <img
                          width="100%"
                          src="/assets/images/socialIcon/facebook.svg"
                          alt=""
                      />
                    </SocialLink>
                    <SocialLink href={homeInfo[0]?.instagram}>
                      <img
                          width="100%"
                          src="/assets/images/socialIcon/ingragram.svg"
                          alt=""
                      />
                    </SocialLink>
                    <SocialLink href={homeInfo[0]?.twitter} className="x-icon">
                      <img
                          width="100%"
                          src="/assets/images/socialIcon/twitter-1.png"
                          alt=""
                          style={{ width: "38px" }}
                      />
                    </SocialLink>

                    <SocialLink href={homeInfo[0]?.whatsapp}>
                      <img
                          width="100%"
                          src="/assets/images/socialIcon/Group 3756.svg"
                          alt=""
                      />
                    </SocialLink>

                    <SocialLink href={homeInfo[0]?.linkedin}>
                      <img
                          width="100%"
                          src="/assets/images/socialIcon/linkIn.svg"
                          alt=""
                      />
                    </SocialLink>
                    <SocialLink href={homeInfo[0]?.youtube}>
                      <img
                          width="100%"
                          src="/assets/images/socialIcon/youtube.svg"
                          alt=""
                      />
                    </SocialLink>
                  </FlexBox>
                </Grid>
              </Grid>
            </Container>
          </Typography>
          <FlexBox>
            <Box
                bg="rgba(0,0,0,0.2)"
                color="white"
                fontSize="14px"
                fontWeight="400"
                lineHeight="1.5"
            >
              {/* © 2021 Blumen. All Rights
            Reserved. */}
            </Box>
          </FlexBox>

          <Container>
            <FooterItem>
              <Grid flexWrap="wrap-reverse" container spacing={6}>
                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <Typography
                      className="footerText"
                      fontSize="14px"
                      fontWeight="400"
                      width="100%"
                      textAlign="left"
                      color="#BDBDBD"
                  >
                    {" "}
                    Copyright © 2015 - {date.getFullYear()} Blumen Computer
                    Trading LLC - All Rights Reserved.
                  </Typography>
                </Grid>

                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <Typography
                      fontSize="14px"
                      fontWeight="400"
                      width="100%"
                      textAlign="left"
                      color="#BDBDBD"
                      marginTop="20px"
                      style={{ display: "flex" }}
                  >
                    <Scroll id="btn">
                      <img
                          className="paymentCard"
                          src="/assets/images/socialIcon/sslcard.png"
                          alt=""
                      />
                    </Scroll>

                    <Scroll href="#top" id="btn" aria-label="Back to top">
                      <Icon
                          className="arrowUp"
                          size="25px"
                          ml={4}
                          mt={2}
                          defaultcolor="auto"
                      >
                        arrowUp
                      </Icon>
                    </Scroll>
                  </Typography>
                </Grid>
              </Grid>
            </FooterItem>
          </Container>
        </Box>
        <div
            style={{
              height: 10,
              marginTop: 10,
              backgroundColor: "#F73F00",
              width: "100%",
            }}
        />
      </FooterTop>
      <noscript>
        <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WQV953R9"
                height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe>
      </noscript>
    </>
  );
};

// const aboutLinks = [
//   "About Us",
//   "FAQ",
//   "Terms & Conditions",
//   "Contact Us",
//   "Help/ Online Service Support",
// ];

// const customerCareLinks = [
//   "Payment Methods",
//   "Refund and Return Policy",
//   "Shipping",
//   "Privacy Policy",
//   "Service Center",
// ];

export const Scroll = styled.a`
  #btn {
    position: fixed;
    bottom: 10px;
    right: 10px;
    z-index: 99;
    font-size: 15px;
    border: none;
    outline: none;
    background-color: gray;
    color: darkgray;
    cursor: pointer;
    padding: 15px;
    border-radius: 4px;
  }
  #btn:hover {
    background-color: white;
  }

  .paymentCard {
    float: right !important;
    width: 60% !important;
  }  

  @media (max-width: 768px) {
    .arrowUp {
      margin-top: -15px;
    }
  }

  .paymentCard {
    @media (max-width: 768px) {
      float: left !important;
      margin-top: -30px;
    }
  }

  @media (max-width: 768px) {
    .arrowUp {
      margin-top: -25px;
    }
  }

  .paymentCard {
    @media (max-width: 400px) {
      float: left !important;
      width: 106% !important;
      margin-top: -30px;
    }
  }
`;

export const SocialLink = styled.a`
  margin-right: 8px;
`;

export const FooterItem = styled.div`
  .footerText {
    margin-top: 25px;
  }

  @media (max-width: 400px) {
    margin-bottom: 75px;
    .footerText {
      margin-top: 0px;
    }
  }
`;

export const FooterTop = styled.footer`
  @media (max-width: 375px) {
    width: 330px;
    padding: 0;
    margin: 0;
    margin-left: 15px;
  }
`;

export default Footer;
