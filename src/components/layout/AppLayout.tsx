import Footer from "@component/footer/Footer";
import Header from "@component/header/Header";
import Section12 from "@component/home-1/Section12";
import MobileNavigationBar from "@component/mobile-navigation/MobileNavigationBar";
import Sticky from "@component/sticky/Sticky";
import Topbar from "@component/topbar/Topbar";
import Head from "next/head";
import React from "react";
import StyledAppLayout from "./AppLayoutStyle";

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
}) => (
  <StyledAppLayout>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta charSet="utf-8" />
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      <meta property="og:site_name" content="BlumenIt" />
         <meta
            property="article:publisher"
            content="https://web.facebook.com/blumenit/"
         />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta name="twitter:card" content="summary_large_image" />
    </Head>
    {/* <MobileTopbar/> */}L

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
    <Footer />
    <MobileNavigationBar />
  </StyledAppLayout>
);

export default AppLayout;
