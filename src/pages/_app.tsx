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
              {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
              <meta property="og:url" content={canonicalUrl} />

              {/* new meta tags  */}

              <div className="App">
                <TawkMessengerReact propertyId="property_id" widgetId="default" />
              </div>
              <link rel="stylesheet" href="/css/style.css" />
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
