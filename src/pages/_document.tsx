import Document, { Head, Html, Main, NextScript } from "next/document";
import { ServerStyleSheet } from "styled-components";
import fs from "fs";
import path from "path";

export default class extends Document {
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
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
    const tawkScript = fs.readFileSync(
      path.join(process.cwd(), "src", "twak.html"),
      "utf-8"
    );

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
          <link
            href="https://fonts.googleapis.com/css2?family=Montserrat&display=swap"
            rel="stylesheet"
          />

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

          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
          />
          <meta property="og:type" content="website" />
          <meta
            property="og:title"
            content="Blumen Computer-Middle East Gaming PC - Buy Custom Gaming PCs Assembled Gaming PC in UAE"
          />
          <meta
            property="og:description"
            content="Blumen Gamers Gaming Pc Shop, Custom Gaming PC, Assembled PC, workstations, rendering, Buy Gaming PCs, Computers, Computer Parts, Computer Components editing PCs and all computer parts much more with 24 Hour delivery in Dubai, Abu Dhabi, UAE | Oman | Qatar | Saudi Arabia and all GCC"
          />
          <meta property="og:url" content="https://www.blumenit.com/" />
          <meta property="og:site_name" content="BlumenIt" />
          <meta
            property="article:publisher"
            content="https://web.facebook.com/blumenit/"
          />
          <meta property="og:image:width" content="500" />
          <meta property="og:image:height" content="500" />
          <meta property="og:image:type" content="image/png" />
          <meta name="twitter:card" content="summary_large_image" />

          {/* Additional meta tags */}
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
          />
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Blumenit" />
          <meta property="og:description" content="Bluman It Website" />
          <meta
            property="og:image"
            content="https://www.startech.com.bd/image/cache/catalog/mobile/samsung/galaxy-f13/galaxy-f13-001-500x500.webp"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
          <div dangerouslySetInnerHTML={{ __html: tawkScript }} />
        </body>
      </Html>
    );
  }
}
