import Head from "next/head";
import Router from "next/router";
import NProgress from "nprogress";
import React, { Fragment, FC, useEffect, useMemo, useState } from "react";
import { FooterSeoContext, getFooterSeo } from "@context/FooterSeoContext";
import { ThemeProvider } from "styled-components";
import { Provider } from "react-redux";
import { GlobalStyles } from "../utils/globalStyles";
import { theme } from "../utils/theme";
import { persistor, store } from "../redux/store";
import { AppProps } from "next/app";
import { PersistGate } from "redux-persist/integration/react";
import Spinner from "@component/Spinner";
import dynamic from "next/dynamic";
// Bundled with the app CSS (hashed, long cache) instead of a separate
// render-blocking <link> to /css/style.css.
import "../styles/style.css";

// Toasts only appear after user actions, so the container and its CSS are
// loaded after hydration instead of blocking the first paint.
const ToastProvider = dynamic(() => import("@component/ToastProvider"), { ssr: false });

//Binding events.
Router.events.on("routeChangeStart", () => NProgress.start());
Router.events.on("routeChangeComplete", () => NProgress.done());
Router.events.on("routeChangeError", () => NProgress.done());

NProgress.configure({ showSpinner: false });

const App: FC<AppProps> = ({ Component, pageProps }: any) => {
  let Layout = Component.layout || Fragment;
  const footerSeo = useMemo(() => getFooterSeo(pageProps), [pageProps]);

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
    <>
      {/* GTM and the Facebook Pixel are loaded (delayed) from _document.tsx. */}
      <Provider store={store}>
        {/*
          Pages that set `Component.skipPersistGate = true` are server-rendered with
          real content instead of a spinner. Redux state from localStorage is
          rehydrated in the background after mount. Such pages must wait for
          rehydration before dispatching to persisted slices (see usePersistRehydrated).
          Function children keep the tree shape identical on server and client,
          so nothing remounts when navigating between gated and ungated pages.
        */}
        <PersistGate persistor={persistor}>
          {(bootstrapped: boolean) => (
          <ThemeProvider theme={theme}>
            <Head>
              {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
              <meta property="og:url" content={canonicalUrl} />
            </Head>
            <GlobalStyles />
            {bootstrapped || Component.skipPersistGate ? (
              <>
                <ToastProvider />
                <FooterSeoContext.Provider value={footerSeo}>
                  <Layout>
                    <Component {...pageProps} />
                  </Layout>
                </FooterSeoContext.Provider>
              </>
            ) : (
              <Spinner
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                  }}
              />
            )}
          </ThemeProvider>
          )}
        </PersistGate>
      </Provider>
      </>
  );
};

export default App;
