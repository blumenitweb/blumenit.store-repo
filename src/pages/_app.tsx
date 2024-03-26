import Head from "next/head";
import Script from 'next/script';
import Router from "next/router";
import NProgress from "nprogress";
import React, { Fragment, FC, useEffect, useState } from "react";
import TawkMessengerReact from "@tawk.to/tawk-messenger-react";
import { ThemeProvider } from "styled-components";
import { Provider } from "react-redux";
import { GlobalStyles } from "../utils/globalStyles";
import { theme } from "../utils/theme";
import { persistor, store } from "../redux/store";
import { AppProps } from "next/app";
import { PersistGate } from "redux-persist/integration/react";
import Spinner from "@component/Spinner";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.min.css";

//Binding events.
Router.events.on("routeChangeStart", () => NProgress.start());
Router.events.on("routeChangeComplete", () => NProgress.done());
Router.events.on("routeChangeError", () => NProgress.done());

NProgress.configure({ showSpinner: false });

const App: FC<AppProps> = ({ Component, pageProps }: any) => {
  let Layout = Component.layout || Fragment;

  const [canonicalUrl, setCanonicalUrl] = useState("");

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      const siteUrl = 'https://blumenit.com';
      const cleanPath = url.split('#')[0].split('?')[0];
      const newCanonicalUrl = `${siteUrl}${url === '/' ? '' : cleanPath}`;
      setCanonicalUrl(newCanonicalUrl);
    };

    // Set initial canonical URL
    handleRouteChange(window.location.pathname);

    // Update canonical URL on route change
    Router.events.on('routeChangeComplete', handleRouteChange);

    return () => {
      Router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, []);

  return (
      <Provider store={store}>
        <PersistGate
            loading={
              <Spinner
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                  }}
              />
            }
            persistor={persistor}
        >
          <ThemeProvider theme={theme}>
            <Head>
              <title>Blumen Computer-Middle East Gaming PC - Buy Custom Gaming PCs Assembled Gaming PC in UAE</title>
              <meta
                  property="og:title"
                  content="Blumen Computer-Middle East Gaming PC - Buy Custom Gaming PCs Assembled Gaming PC in UAE"
              />
              <meta
                  property="og:description"
                  content="Blumen Gamers Gaming Pc Shop, Custom Gaming PC, Assembled PC, workstations, rendering, Buy Gaming PCs, Computers, Computer Parts, Computer Components editing PCs and all computer parts much more with 24 Hour delivery in Dubai, Abu Dhabi, UAE | Oman | Qatar | Saudi Arabia and all GCC"
              />
              {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
              <meta property="og:url" content={canonicalUrl} />
              <meta property="og:site_name" content="BlumenIt" />
              <meta
                  property="article:publisher"
                  content="https://web.facebook.com/blumenit/"
              />
              <meta property="og:image:width" content="1200" />
              <meta property="og:image:height" content="630" />
              <meta property="og:image:type" content="image/png" />
              <meta name="twitter:card" content="summary_large_image" />

              {/* Additional meta tags */}
              <meta
                  name="viewport"
                  content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
              />
              <meta property="og:type" content="website" />
              <meta
                  property="og:image"
                  content="/og-image.jpg"
              />

              {/* new meta tags  */}

              <div className="App">
                <TawkMessengerReact propertyId="property_id" widgetId="default" />
              </div>
            </Head>
            <GlobalStyles />
            <Provider store={store}>
              <ToastContainer containerId="checkout3Toast" draggable={false} />

              <Layout>
                <Component {...pageProps} />
              </Layout>
            </Provider>
          </ThemeProvider>
        </PersistGate>
      </Provider>
  );
};

export default App;
