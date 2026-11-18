import dynamic from "next/dynamic";
import Header from "@component/header/Header";

// Below the fold: split into their own chunks. They still server-render; only
// their JavaScript is loaded separately. Each page needs only one of the two footers.
const Footer = dynamic(() => import("@component/footer/Footer"));
const FooterV2 = dynamic(() => import("@component/footerV2/FooterV2"));
const Section12 = dynamic(() => import("@component/home-1/Section12"));
const FloatingWhatsApp = dynamic(() => import("@component/floatingWhatsApp/FloatingWhatsApp"));
import MobileNavigationBar from "@component/mobile-navigation/MobileNavigationBar";
import Sticky from "@component/sticky/Sticky";
import Topbar from "@component/topbar/Topbar";
import Head from "next/head";
import React from "react";
import StyledAppLayout from "./AppLayoutStyle";
import { useRouter } from "next/router"; // ✅ import router

type Props = {
    title?: string;
    description?: string;
    navbar?: React.ReactChild;
    children?: JSX.Element | JSX.Element[];
};

const AppLayout: React.FC<Props> = ({
                                        children,
                                        navbar,
                                        title = "Blumen Computer-Middle East Gaming PC - Buy Custom Gaming PCs Assembled Gaming PC in UAE",
                                        description = "Blumen Gamers Gaming Pc Shop, Custom Gaming PC, Assembled PC, workstations, rendering, Buy Gaming PCs, Computers, Computer Parts, Computer Components editing PCs and all computer parts much more with 24 Hour delivery in Dubai, Abu Dhabi, UAE | Oman | Qatar | Saudi Arabia and all GCC",
                                    }) => {
    const router = useRouter(); // ✅

    // ✅ Match dynamic routes
    const isSlugPage = router.pathname === "/[slug]" || router.pathname === "/[...slug]";

    return (
        <StyledAppLayout>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta charSet="utf-8" />
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                <meta property="og:site_name" content="BlumenIt" />
                <meta property="article:publisher" content="https://web.facebook.com/blumenit/" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:type" content="image/png" />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>

            <Topbar />

            <Sticky fixedOn={0}>
                <Header />
            </Sticky>

            {navbar && <div className="section-after-sticky">{navbar}</div>}
            {!navbar ? (
                <div className="section-after-sticky">{children}</div>
            ) : (
                children
            )}

            <Section12 />

            {/* Conditionally render Footer or message */}
            {isSlugPage ? (
                <FooterV2 />
            ) : (
                <Footer />
            )}

            <FloatingWhatsApp />

            <MobileNavigationBar />
        </StyledAppLayout>
    );
};

export default AppLayout;
