import { createContext, useContext } from "react";

// SEO text shown in FooterV2 (the footer of the [slug] / [...slug] pages).
// It comes from the page's own getServerSideProps data, so the footer does
// not need to call /page/{slug}/ a second time from the browser.
export interface FooterSeo {
  details2: string;
  relatedLinksHtml: string;
}

const EMPTY: FooterSeo = { details2: "", relatedLinksHtml: "" };

// Pulls the footer fields out of the props returned by [slug] / [...slug]:
// product -> data.details_2, category -> data.details.details_2.
export const getFooterSeo = (pageProps: any): FooterSeo => {
  const type = pageProps?.type;
  const data = pageProps?.data;
  if (!data) return EMPTY;

  const source = type === "category" ? data.details : type === "product" ? data : null;
  if (!source) return EMPTY;

  return {
    details2: source.details_2 || "",
    relatedLinksHtml: source.related_links || "",
  };
};

export const FooterSeoContext = createContext<FooterSeo>(EMPTY);

export const useFooterSeo = () => useContext(FooterSeoContext);
