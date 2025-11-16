import React, { useEffect, useState } from "react";
import { useAppSelector } from "@redux/hooks";
import Link from "next/link";
import { useRouter } from "next/router";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import styled from "styled-components";
import Box from "../Box";
import Container from "../Container";
import FlexBox from "../FlexBox";
import Grid from "../grid/Grid";
import Icon from "../icon/Icon";
import Typography, { Paragraph } from "../Typography";
import StyledSearchBox from "@component/search-box/SearchBoxStyle";
import TextField from "@component/text-field/TextField";

const FooterV2: React.FC = () => {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [customerService, setCustomerService] = useState<any[]>([]);
    const [information, setInformation] = useState<any[]>([]);
    const [details2, setDetails2] = useState<string>("");
    const [relatedLinks, setRelatedLinks] = useState<{ href: string; text: string }[]>([]);

    // Build slug based on current path
    // Remove leading slash, remove query params, keep pathname as slug for API
    const slug = router.asPath.split("?")[0].replace(/^\/|\/$/g, ""); // remove leading/trailing slash

    const parseRelatedLinks = (htmlString: string) => {
        if (!htmlString) return [];
        const decoded = decodeHtml(htmlString);
        const regex = /<a\s+href=['"]([^'"]+)['"][^>]*>(.*?)<\/a>/g; // handle both quote types
        let match;
        const links: { href: string; text: string }[] = [];
        while ((match = regex.exec(decoded)) !== null) {
            links.push({ href: match[1].trim(), text: match[2].trim() });
        }
        return links;
    };

    const cleanHtml = (html: string) => {
        if (!html) return "";
        const decoded = decodeHtml(html);       // decode &lt; → <
        return decoded.replace(/<br\s*\/?>/gi, " "); // remove <br> or <br/>
    };


    // API URL
    const apiUrl = slug
        ? `${API_BASE_URL}/page/${slug}/`
        : null;

    const callApis = async () => {
        try {
            const [footerRes, pageRes] = await Promise.all([
                fetch(`${API_BASE_URL}/footer-data/`),
                apiUrl ? fetch(apiUrl) : Promise.resolve(null),
            ]);

            const footerData = await footerRes.json();
            setCustomerService(footerData?.customer_service || []);
            setInformation(footerData?.info_pages || []);

            if (pageRes) {
                const pageData = await pageRes.json();
                setDetails2(pageData?.results?.data?.details?.details_2 || "");

                const linksHtml = pageData?.results?.data?.details?.related_links || "";
                setRelatedLinks(parseRelatedLinks(linksHtml));
            } else {
                setDetails2("");
                setRelatedLinks([]);
            }
        } catch (error) {
            console.error("API fetch error:", error);
            setDetails2("");
        }
    };

    useEffect(() => {
        if (!router.isReady) return; // wait for router to be ready
        callApis();
    }, [router.isReady, slug]);

    const homeInfo = useAppSelector((state) => state.homeData.homeInfo);
    const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${homeInfo[0]?.email}&su=SUBJECT&body=BODY`;

    let date = new Date();

    const subscribeHandler = async (emailToSubscribe: string) => {
        try {
            const res = await fetch(`${API_BASE_URL}/subscription/`, {
                method: "POST",
                body: JSON.stringify({ email: emailToSubscribe }),
                headers: { "Content-Type": "application/json" },
            });

            if (res.status === 201) {
                toast("Subscribed successfully", { type: "success", toastId: "subscribetoastid" });
                setEmail("");
            } else {
                const data = await res.json();
                toast(data.email || "Subscription failed", { type: "error", toastId: "subscribetoastid" });
            }
        } catch {
            toast("Subscription error", { type: "error", toastId: "subscribetoastid" });
        }
    };

    const currentYear = new Date().getFullYear();

    const decodeHtml = (html) => {
        if (typeof window === "undefined") return html;
        const txt = document.createElement("textarea");
        txt.innerHTML = html;
        return txt.value;
    };

    return (
        <>
            <link rel="stylesheet" type="text/css" href="../css/style.css" />
            <FooterTop style={{ overflowX: "hidden" }}>
                <Box bg="#0F3460">
                    <Container color="white">
                        <Box py="2rem" overflow="hidden">
                            <Grid container spacing={6}>
                                <Grid item lg={4} md={6} sm={12} xs={12}>
                                    {details2 ? (
                                        <div
                                            className="footer-category-info"
                                            dangerouslySetInnerHTML={{ __html: cleanHtml(details2) }}
                                        ></div>
                                    ) : (
                                        <p>No details available</p>
                                    )}
                                </Grid>

                                {/* Information links */}
                                <Grid item lg={2} md={6} sm={6} xs={12}>
                                    <Typography fontWeight="600" mb="1.25rem" fontSize="23px">
                                        Related Links
                                    </Typography>
                                    <div className="footer-link">
                                        {relatedLinks.length > 0 ? (
                                            relatedLinks.map((link, index) => (
                                                <div key={index}>
                                                    <Link href={link.href}>
                                                        <a className="footer-text">{link.text}</a>
                                                    </Link>
                                                </div>
                                            ))
                                        ) : (
                                            <p>No related links available</p>
                                        )}
                                    </div>
                                </Grid>

                                {/* Customer Service links */}
                                <Grid item lg={3} md={6} sm={6} xs={12}>
                                    <Typography fontSize="25px" fontWeight="600" mb="1.25rem">
                                        Customer Service
                                    </Typography>
                                    <div className="footer-link">
                                        <a href="/about" className="footer-text">About Us</a>
                                        <a href="/faq" className="footer-text">FAQ</a>
                                        <a href="/contact-us" className="footer-text">Contact Us</a>
                                        {information.map((item, index) => (
                                            <Link key={index} href={`/informations?id=${item?.id}`}>
                                                <a className="footer-text">{item?.title}</a>
                                            </Link>
                                        ))}
                                    </div>
                                    <div>
                                        {customerService.map((item, index) => (
                                            <a key={index} href={`/customer-services/${item?.id}`} className="footer-text">
                                                {item?.title}
                                            </a>
                                        ))}
                                        <Link href="/vendor-list">
                                            <a
                                                style={{
                                                    color: "white",
                                                    cursor: "pointer",
                                                    fontWeight: "Regular",
                                                    fontSize: "14px",
                                                    padding: "0.3rem 0",
                                                    display: "block",
                                                }}
                                            >
                                                Vendors
                                            </a>
                                        </Link>
                                    </div>
                                </Grid>

                                {/* Contact Info */}
                                <Grid item lg={3} md={6} sm={12} xs={12}>
                                    <Typography fontSize="25px" fontWeight="600" mb="1.25rem">
                                        Contact info
                                    </Typography>

                                    <Typography py="0.3rem" color="gray.500">
                                        <Grid container spacing={12}>
                                            <Grid item lg={2} md={2} sm={2} xs={2}>
                                                <img src="/assets/images/location.png" alt="location" />
                                            </Grid>
                                            <Grid item lg={10} md={10} sm={10} xs={10}>
                                                <div style={{ color: "white", fontSize: "14px" }}>
                                                    {homeInfo[0]?.shop_address}
                                                </div>
                                            </Grid>
                                        </Grid>
                                    </Typography>

                                    <Typography py="0.3rem" mb="1rem" color="gray.500">
                                        <Grid container spacing={12}>
                                            <Grid item lg={2} md={2} sm={2} xs={2}>
                                                <img src="/assets/images/phone.png" alt="phone" />
                                            </Grid>
                                            <Grid item lg={10} md={10} sm={10} xs={10}>
                                                <a href={`tel:${homeInfo[0]?.phone}`}>
                                                    <div style={{ color: "#FF5300", fontSize: "20px" }}>
                                                        {homeInfo[0]?.phone}
                                                    </div>
                                                </a>
                                            </Grid>
                                        </Grid>
                                    </Typography>

                                    <Typography py="0.3rem" color="gray.500">
                                        <Grid container spacing={12}>
                                            <Grid item lg={2} md={2} sm={2} xs={2}>
                                                <img src="/assets/images/email.png" alt="email" />
                                            </Grid>
                                            <Grid item lg={10} md={10} sm={10} xs={10}>
                                                <a href={emailLink} target="_blank" rel="noopener noreferrer">
                                                    <div style={{ color: "#FF5300", fontSize: "20px" }}>
                                                        {homeInfo[0]?.email}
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

                                        <Scroll href="#top" id="btn">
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

                    <div
                        style={{
                            height: 10,
                            marginTop: 10,
                            backgroundColor: "#F73F00",
                            width: "100%",
                        }}
                    />

                </Box>
            </FooterTop>
            <noscript>
                <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WQV953R9"
                        height="0" width="0" style="display:none;visibility:hidden"></iframe>
            </noscript>
        </>
    );
};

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


const DetailsWrapper = styled.div`
  color: white;
  font-size: 16px;
  line-height: 1.5;

  h2 {
    margin-bottom: 1rem;
  }

  a {
    color: #ff5300;
    text-decoration: underline;
  }

  br {
    margin-bottom: 1rem;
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

export default FooterV2;
