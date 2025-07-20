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

    // Build slug based on current path
    // Remove leading slash, remove query params, keep pathname as slug for API
    const slug = router.asPath.split("?")[0].replace(/^\/|\/$/g, ""); // remove leading/trailing slash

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
            } else {
                setDetails2("");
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
                                            dangerouslySetInnerHTML={{ __html: decodeHtml(details2) }}
                                        ></div>
                                    ) : (
                                        <p>No details available</p>
                                    )}
                                </Grid>

                                {/* Information links */}
                                <Grid item lg={2} md={6} sm={6} xs={12}>
                                    <Typography fontWeight="600" mb="1.25rem" fontSize="23px">
                                        Information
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
                                </Grid>

                                {/* Customer Service links */}
                                <Grid item lg={3} md={6} sm={6} xs={12}>
                                    <Typography fontSize="25px" fontWeight="600" mb="1.25rem">
                                        Customer Service
                                    </Typography>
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

                    {/* ...rest of footer content (subscribe, social links, copyright, etc.)... */}

                </Box>
            </FooterTop>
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
  /* ...rest of your styles */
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
