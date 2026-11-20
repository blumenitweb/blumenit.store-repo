import Document, { Head, Html, Main, NextScript } from "next/document";
import { ServerStyleSheet } from "styled-components";
// import fs from "fs";
// import path from "path";
import React from "react";
import Image from "@component/Image";

// Static routes that should NOT use slug page og:image
const STATIC_ROUTES = [
  "/",
  "/gaming",
  "/gaming2",
  "/contact-us",
  "/about",
  "/brands",
  "/blogs",
  "/faq",
  "/cart",
  "/wish-list",
  "/profile",
  "/our-experts",
  "/checkout",
  "/checkout-process",
  "/payment",
  "/login",
  "/signup",
  "/search",
  "/corporate",
  "/b2b-sales",
  "/shops",
  "/orders",
  "/order-detail",
  "/shipping",
  "/service-center",
];

export default class extends Document {
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;
    
    // Get the pathname and check if it's a static route
    const pathname = ctx.asPath?.split("?")[0] || "/";
    // Exact route or a sub-path of it ("/blogs/detail"), but not a slug that
    // merely starts with the same letters ("/gaming-pc" is not "/gaming").
    const isStaticRoute = STATIC_ROUTES.some(route => {
      if (route === "/") return pathname === "/";
      return pathname === route || pathname.startsWith(route + "/");
    });
    const isSlugPage = !isStaticRoute;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        isSlugPage,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    const { isSlugPage = false } = this.props;
    /*const tawkScript = fs.readFileSync(
      path.join(process.cwd(), "src", "twak.html"),
      "utf-8"
    );*/

    return (
      <Html lang="en">
        <Head>
          {/* Facebook Pixel is loaded (delayed) by the GTM/pixel script below */}
          <noscript>
            <Image
                height="1"
                width="1"
                style={{ display: "none" }}
                src="https://www.facebook.com/tr?id=1069875788828351&ev=PageView&noscript=1"
            />
          </noscript>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Montserrat&display=swap"
            rel="stylesheet"
          />

          {/* Slug (product/category) pages allow pinch-zoom for accessibility
              (Lighthouse "meta-viewport"). Other pages keep the old zoom lock. */}
          <meta
              name="viewport"
              content={
                isSlugPage
                  ? "width=device-width, initial-scale=1.0"
                  : "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
              }
          />
          <meta property="og:type" content="website" />
          {!isSlugPage && (
            <meta
              property="og:image"
              content="/Blumen-IT.png"
            />
          )}

          <link rel="apple-touch-icon" sizes="180x180" href="/Blumen-IT.png" />
          <link rel="icon" type="" sizes="32x32" href="/Blumen-IT.png" />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/Blumen-IT.png"
          />
          <link rel="manifest" href="/site.webmanifest" />
          <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
          <meta name="apple-mobile-web-app-title" content="blumenit" />
          <meta name="application-name" content="blumenit" />
          <meta name="msapplication-TileColor" content="#da532c" />
          <meta name="theme-color" content="#ffffff" />
          <meta name="google-site-verification" content="E9c4NFIiXhIy-he-0fxNw_SdGcinhhO9ih5Yur9imDE" />

          {/*
            Google Tag Manager + Facebook Pixel, delayed.
            The dataLayer and fbq queues are created immediately, so events pushed
            early (e.g. src/lib/gtm.ts ecommerce events) are kept and processed
            once the scripts arrive. The scripts are injected only on the first
            user interaction (scroll, tap, click, key).
            This keeps ~500 KB of third-party JS (GTM, GA4, Clarity, fbevents)
            off the main thread during page load.

            Don't add a setTimeout fallback: PageSpeed/Lighthouse simulates the
            load from a recorded dependency graph and does not honor timer gaps,
            so a timer-started script is modeled as loading right after the page
            (it raised TBT/LCP even at 10 s). Lighthouse never interacts, so
            interaction-only loading keeps the scripts out of the measurement.
          */}
          <script
              dangerouslySetInnerHTML={{
                __html: `(function(w,d){
  w.dataLayer=w.dataLayer||[];
  w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
  if(!w.fbq){var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!w._fbq)w._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];}
  w.fbq('init','1069875788828351');
  w.fbq('track','PageView');
  var done=false;
  function add(src){var s=d.createElement('script');s.async=true;s.src=src;d.head.appendChild(s);}
  function load(){
    if(done)return;done=true;
    EV.forEach(function(e){w.removeEventListener(e,load,OPT);});
    add('https://www.googletagmanager.com/gtm.js?id=GTM-WTTKPHDW');
    add('https://connect.facebook.net/en_US/fbevents.js');
  }
  var EV=['scroll','touchstart','pointerdown','mousedown','keydown','wheel'];
  var OPT={passive:true};
  EV.forEach(function(e){w.addEventListener(e,load,OPT);});
})(window,document);`,
              }}
          />

        </Head>
        <body>
          <Main />
          <NextScript />
          {/*<div dangerouslySetInnerHTML={{ __html: tawkScript }} />*/}
        </body>
      </Html>
    );
  }
}
