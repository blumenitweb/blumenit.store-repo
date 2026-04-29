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
  "/pc-builder",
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
    const isStaticRoute = STATIC_ROUTES.some(route => {
      if (route === "/") return pathname === "/";
      return pathname.startsWith(route);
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
          <script
              dangerouslySetInnerHTML={{
                __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '582475690532473');
                fbq('track', 'PageView');
              `,
              }}
          />
          <noscript>
            <Image
                height="1"
                width="1"
                style={{ display: "none" }}
                src="https://www.facebook.com/tr?id=582475690532473&ev=PageView&noscript=1"
            />
          </noscript>
          <link
            href="https://fonts.googleapis.com/css2?family=Montserrat&display=swap"
            rel="stylesheet"
          />

          <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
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

          {/* Google Tag Manager */}
          <script
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WQV953R9');`,
              }}
          />
          {/* End Google Tag Manager */}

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
