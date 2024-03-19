import Head from "next/head";
import Script from 'next/script';
import Router from "next/router";
import NProgress from "nprogress";
import React, { Fragment, FC } from "react";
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
            <meta property="og:url" content="https://www.blumenit.com/" />
            <meta property="og:site_name" content="BlumenIt" />
            <meta
              property="article:publisher"
              content="https://web.facebook.com/blumenit/"
            />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:type" content="image/png" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="google-site-verification" content="E9c4NFIiXhIy-he-0fxNw_SdGcinhhO9ih5Yur9imDE" />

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

            {/* Google analytics */}

            <Script id="gtm-configuration">
              {`
                (function(w,d,s,l,i){
                  w[l]=w[l]||[];
                  w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
                  var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
                  j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                  f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-WQV953R9');
              `}
            </Script>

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

// Only uncomment this method if you have blocking data requirements for
// every single page in your application. This disables the ability to
// perform automatic static optimization, causing every page in your app to
// be server-side rendered.
//
// App.getInitialProps = async (appContext) => {
//   // calls page's `getInitialProps` and fills `appProps.pageProps`
//   const appProps = await App.getInitialProps(appContext);
//
//   return { ...appProps }
// }

export default App;
