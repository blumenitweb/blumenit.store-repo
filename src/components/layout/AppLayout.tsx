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
  navbar?: React.ReactChild;
  children?: JSX.Element | JSX.Element[];
};

const AppLayout: React.FC<Props> = ({
  children,
  navbar,
  title = "Blumen IT",
}) => (
  <StyledAppLayout>
    <Head>
      <title>{title}</title>
      <meta charSet="utf-8" />
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
    </Head>
    {/* <MobileTopbar/> */}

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
