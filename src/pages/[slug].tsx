import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import { GetServerSideProps } from "next";
import Head from "next/head";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import Hidden from "@component/hidden/Hidden";
import Icon from "@component/icon/Icon";
import IconButton from "@component/buttons/IconButton";
import Card from "@component/Card";
import NavbarLayout from "@component/layout/NavbarLayout";
import ProductDescription from "@component/products/ProductDescription";
import ProductIntro from "@component/products/ProductIntro";
import ProductSpecification from "@component/products/ProductSpecification";
import Sidenav from "@component/sidenav/Sidenav";
import Spinner from "@component/Spinner";
import Pagination from "@component/pagination/Pagination";
import { H1, Paragraph, SemiSpan } from "@component/Typography";
import usePersistRehydrated from "@hook/usePersistRehydrated";
import { useDispatch, useSelector } from "react-redux";
import { APP_URL, API_BASE_URL } from "./api/hello";
import fs from "fs";
import path from "path";

// Split into separate chunks so product pages don't download category-only
// code (MUI filter card, banner carousel) and vice versa. They still render on
// the server; only the JavaScript is loaded separately.
const Carousel = dynamic(() => import("@component/carousel/Carousel"));
const ProductCard1List = dynamic(() => import("@component/products/ProductCard1List"));
const ProductCard9List = dynamic(() => import("@component/products/ProductCard9List"));
const ProductFilterCardCat = dynamic(() => import("@component/products/ProductFilterCardCat"));
// Below the fold on product pages: ProductReview pulls in formik + yup.
const ProductReview = dynamic(() => import("@component/products/ProductReview"));
const RelatedProducts = dynamic(() => import("@component/products/RelatedProducts"));

import {
    setFilteredProducts,
    selectFilteredProducts,
} from "@redux/reducers/filteredProducts";
import {
    setCatSelected,
    setSortBy,
    restoreFiltering,
    selectCategoryItems,
} from "@redux/reducers/categoryReducer";
import { CenteredDiv } from "@component/home-1/Section1";
import Typography from "@component/Typography";
import { StyledCarouselCard1CAT } from "@component/carousel-cards/CarouselCardStyle";

// ---------------------------- TYPES ----------------------------

type ProductType = {
    type: "product";
    data: {
        id: number;
        title: string;
        slug: string;
        sku: string;
        avg_rating: number | null;
        meta_title: string;
        meta_description: string;
        meta_keyword: string | null;
        full_description: string;
        short_description: string;
        active_short_description: boolean;
        details_1: string;
        details_2: string;
        product_reviews?: any[];
        related_products?: any[];
    };
};

type CategoryType = {
    type: "category";
    data: {
        details: {
            id: number;
            title: string;
            slug: string;
            subtitle: string;
            icon: string;
            banner: string;
            meta_title?: string;
            meta_description?: string;
            meta_keyword?: string | null;
            used_keywords?: string | null;
            details_1?: string;
            details_2?: string;
        };
        product_list: any[];
        category_banner_data: any[];
        title: string;
    };
};

type PageProps = (ProductType | CategoryType) & {
  count: number;
  page: number;
};

// Cleans CMS HTML once per value. Runs at module scope so it isn't recreated on
// every render.
const decodeHtml = (html: string): string => {
    if (!html || typeof html !== "string") return "";

    // Step 1: Basic entity decode (SSR-safe)
    let clean = html
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, " ");

    // Step 2: Strip <span> wrappers but keep inner HTML
    clean = clean
        .replace(/<(span)\b[^>]*>/gi, "")   // remove opening <span ...>
        .replace(/<\/span>/gi, "");         // remove closing </span>

    // Step 3: Strip style attributes (prevents broken font-family)
    clean = clean.replace(/ style="[^"]*"/gi, "");

    // Step 4: Normalize extra whitespace
    return clean.replace(/\s+/g, " ").trim();
};

const ProductDetailSection = styled.section`
    margin-top: 10px;
    overflow: hidden;
    border: 1px solid #d5dbe0;
    border-radius: 7px;
    background: #fff;

    h3 {
        display: flex;
        min-height: 54px;
        align-items: center;
        padding: 0 18px;
        margin: 0;
        color: #127dc6;
        font-size: 16px;
        font-weight: 600;
    }

    .accordion-content {
        padding: 7px 18px 18px;
        border-top: 1px solid #e2e6e9;
    }

    @media (max-width: 600px) {
        h3 { min-height: 48px; padding: 0 14px; font-size: 15px; }
        .accordion-content { padding: 7px 14px 14px; }
    }
`;

// ------------------------- COMPONENT ---------------------------

const DynamicPage = ({ type, data, count }: PageProps) => {
    const availability =
        (data as any)?.quantity > 0
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock";

    let jsonLd;

    if (type === "product") {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Product",

      name: data?.title,
      description: data?.short_description,

      ...(data?.gtin?.length === 12 && {
        gtin12: data.gtin,
      }),

      ...(data?.gtin?.length === 13 && {
        gtin13: data.gtin,
      }),

      ...(data?.mpn || data?.bar_code
        ? {
            mpn: data.mpn || data.bar_code,
          }
        : {}),

      image: data?.product_images?.[0]?.file,

      sku: data?.sku,

      brand: data?.brand?.title
        ? {
            "@type": "Brand",
            name: data.brand.title,
          }
        : undefined,

      url: `https://blumenit.com/${data?.slug}`,

      category: data?.product_category?.title,

      offers: {
        "@type": "Offer",
        url: `https://blumenit.com/${data?.slug}`,
        priceCurrency: "AED",
        price: Number(data?.price).toFixed(2),
        availability,
        itemCondition: "https://schema.org/NewCondition",
        acceptedPaymentMethod:["http://purl.org/goodrelations/v1#VISA", "http://purl.org/goodrelations/v1#COD", "http://purl.org/goodrelations/v1#MasterCard"] ,
      },
    };
  } else {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",

      name: data?.details?.title,
      description: data?.details?.meta_description,
      url: `https://blumenit.com/${data?.details?.slug}`,

      mainEntity: {
        "@type": "ItemList",

        numberOfItems: data?.product_list?.length ?? 0,

        itemListElement:
          data?.product_list?.map((product, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: product?.title,
            url: `https://blumenit.com/${product?.slug}`,
          })) ?? [],
      },
    };
  }

    const router = useRouter();
    const shareUrl = `${APP_URL}/${router.query.slug}`;
    const dispatch = useDispatch();
    const rehydrated = usePersistRehydrated();

    const { sortBy } = useSelector(selectCategoryItems);
    const [filterOption, setFilterOption] = useState<any>([]);
    const [filterStart, setFilterStart] = useState(false);
    const page = Number(router.query.page || 1);
    const slug = router.query.slug as string;

    // Inject category data into Redux. This page renders before redux-persist
    // restores saved state (skipPersistGate), and the `category` slice is
    // persisted, so wait for rehydration or the restored state would overwrite
    // these dispatches.
    useEffect(() => {
        if (!rehydrated) return;
        if (type === "category" && "product_list" in data) {
            dispatch(setFilteredProducts(data.product_list));
            dispatch(setCatSelected(data));
            dispatch(restoreFiltering());
        }
    }, [rehydrated, type, data, dispatch]);
    const { filteredProducts, loading } = useSelector(selectFilteredProducts);

    const details1Html = useMemo(
        () => decodeHtml(type === "product" ? data.details_1 : data.details?.details_1),
        [type, data]
    );

    useEffect(() => {
        if (type === "category") {
            fetch(`${API_BASE_URL}/filtering-attributes/${slug}/category/`)
                .then((res) => res.json())
                .then((filterData) => {
                    if (filterData?.msg) setFilterOption(null);
                    else setFilterOption(filterData);
                });
        }
    }, [slug]);

    const [view, setView] = useState("grid");

    const pagecount = count && count / 20;

    return (
        <div>
            <Head>
                <title>
                    {type === "product"
                        ? data.meta_title || data.title
                        : data.details?.meta_title || data.details?.title}
                </title>
                <meta
                    name="title"
                    content={type === "product" ? data.meta_title : data.details?.meta_title}
                />
                <meta
                    name="description"
                    content={
                        type === "product"
                            ? data.meta_description || data.short_description
                            : data.details?.meta_description || data.subtitle
                    }
                />
                <meta
                    name="keywords"
                    content={
                        type === "product"
                            ? data.meta_keyword
                            : data.details?.used_keywords || data.details?.meta_keyword
                    }
                />
                <meta property="og:url" content={shareUrl} />
                <meta
                    property="og:title"
                    content={type === "product" ? data.meta_title : data.details?.meta_title}
                />
                <meta
                    property="og:description"
                    content={
                        type === "product"
                            ? data.meta_description
                            : data.details?.meta_description
                    }
                />
                <meta property="og:image" content={type === "product" && data.product_images?.[0]?.file ? data.product_images[0].file : "/Blumen-IT.png"} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <script      type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
            </Head>

            {type === "product" ? (
                <>
                    <ProductIntro {...data}>
                        <ProductDetailSection>
                            <h3>Description</h3>
                            <div className="accordion-content">
                                <ProductDescription {...data} hideTitle />
                                {data.details_1 && (
                                    <div
                                        className="category-info"
                                        dangerouslySetInnerHTML={{
                                            __html: details1Html,
                                        }}
                                    />
                                )}
                            </div>
                        </ProductDetailSection>
                        <ProductDetailSection>
                            <h3>Specifications</h3>
                            <div className="accordion-content">
                                <ProductSpecification {...data} />
                            </div>
                        </ProductDetailSection>
                        <ProductDetailSection>
                            <h3>Reviews ({data?.product_reviews?.length || 0})</h3>
                            <div className="accordion-content">
                                <ProductReview {...data} />
                            </div>
                        </ProductDetailSection>
                    </ProductIntro>
                                <br/>
                    <RelatedProducts data={data?.related_products || []} />
                </>
            ) : (
                <Box mt="40px">
                    {data?.category_banner_data && (
                        <Carousel
                            totalSlides={data?.category_banner_data?.length}
                            visibleSlides={1}
                            infinite={true}
                            autoPlay={true}
                            showDots={true}
                            showArrow={false}
                            spacing="0px"
                        >
                            {data?.category_banner_data?.map((item: any, ind: any) => (
                                <StyledCarouselCard1CAT key={ind}>
                                    <div
                                        className="image-holder"
                                        style={{
                                            backgroundImage: `url(${item?.file && item?.file})`,
        
                                        }}
                                    >
                                        <div>
        
                                            <Typography color="white" mb="1.35rem" ml="30px">
        
                                            </Typography>
        
                                        </div>
                                    </div>
        
        
                                </StyledCarouselCard1CAT>
                            ))}
                        </Carousel>
                    )}
                    <FlexBox
                        p="1.25rem"
                        flexWrap="wrap"
                        justifyContent="space-between"
                        alignItems="center"
                        mb="55px"
                        as={Card}
                    >
                        <Box flex="1 1 60%" minWidth="300px">
                            <H1 fontSize={16} fontWeight={500}>
                                {data.details?.meta_description}
                            </H1>
                        </Box>

                        <FlexBox flex="1 1 40%" flexWrap="wrap" alignItems="center" justifyContent="flex-end" minWidth="300px">
                            <Paragraph color="text.muted" mr="1rem">
                                Sort By :
                            </Paragraph>

                            <Box mr="1.75rem" minWidth="150px" maxWidth="200px" width="100%">
                                <select
                                    style={{
                                        width: "100%",
                                        height: "40.5px",
                                        border: "1px solid #e5e5e5",
                                        borderRadius: "5px",
                                        padding: "0 10px",
                                        fontSize: "14px",
                                        color: "#666",
                                        outline: "none",
                                    }}
                                    value={sortBy ?? 0}
                                    onChange={(e) => {
                                        setFilterStart(true);
                                        dispatch(setSortBy(e.target.value));
                                    }}
                                >
                                    <option value={0}>Select....</option>
                                    {sortOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </Box>

                            <Paragraph color="text.muted" mr="0.5rem">
                                View:
                            </Paragraph>

                            <IconButton size="small" onClick={() => setView("grid")}>
                                <Icon variant="small" color={view === "grid" ? "primary" : "inherit"}>
                                    grid
                                </Icon>
                            </IconButton>

                            <IconButton size="small" onClick={() => setView("list")}>
                                <Icon variant="small" color={view === "list" ? "primary" : "inherit"}>
                                    menu
                                </Icon>
                            </IconButton>

                            {/* CSS-only breakpoint: same markup on server and client,
                                so no hydration mismatch or layout shift. */}
                            <Hidden up={1024}>
                                <Sidenav
                                    position="left"
                                    scroll
                                    handle={
                                        <IconButton size="small">
                                            <Icon>options</Icon>
                                        </IconButton>
                                    }
                                >
                                    <ProductFilterCardCat
                                        filterStart={filterStart}
                                        setFilterStart={setFilterStart}
                                        filterOption={filterOption}
                                        titleData={data}
                                    />
                                </Sidenav>
                            </Hidden>

                        </FlexBox>
                    </FlexBox>

                    <Grid container spacing={6}>
                        <Hidden as={Grid} item lg={3} xs={12} down={1024}>
                            <ProductFilterCardCat
                                filterStart={filterStart}
                                setFilterStart={setFilterStart}
                                filterOption={filterOption}
                                titleData={data}
                            />
                        </Hidden>

                        {/* `loading` starts true in the store before any client effect
                            runs, so only show the spinner once a filter request has
                            started. Otherwise the server would render a spinner
                            instead of the product grid. */}
                        {loading && filterStart ? (
                            <CenteredDiv><Spinner /></CenteredDiv>
                        ) : (
                            <Grid item lg={9} xs={12}>
                                {view === "grid" ? <ProductCard1List title={data} /> : <ProductCard9List title={data} />}

                                <div
                                    className="category-info"
                                    dangerouslySetInnerHTML={{
                                        __html: details1Html,
                                    }}
                                ></div>

                                <FlexBox flexWrap="wrap" justifyContent="space-between" alignItems="center" mt="32px">
                                    <SemiSpan>Showing {data.product_list?.length} of {count} Products</SemiSpan>
                                    <Pagination
                                        pageCount={pagecount}
                                        categoriesData={filteredProducts}
                                        id={data.details.id}
                                        slug={data.details.slug}
                                        page3={page} // CHANGE: Now passed as number (not string)
                                    />
                                </FlexBox>
                            </Grid>
                        )}
                    </Grid>
                </Box>
            )}
        </div>
        
    );
};

DynamicPage.layout = NavbarLayout;
// Server-render real content instead of the PersistGate spinner (see _app.tsx).
DynamicPage.skipPersistGate = true;

// Loaded once per server process instead of on every request. Kept out of the
// top-level imports so it can never end up in the browser bundle.
let oldUrlMappingCache: Record<string, string> | null = null;
const getOldUrlMapping = (): Record<string, string> => {
    if (!oldUrlMappingCache) {
        const filePath = path.join(process.cwd(), "public", "oldurl_mapping.json");
        oldUrlMappingCache = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    }
    return oldUrlMappingCache;
};

// Old category URLs, indexed by "pathname + search" for O(1) lookup.
let oldCategoryMappingCache: Map<string, string> | null = null;
const getOldCategoryMapping = (): Map<string, string> => {
    if (!oldCategoryMappingCache) {
        const filePath = path.join(process.cwd(), "public", "old_category_mapping.json");
        const mapping = JSON.parse(fs.readFileSync(filePath, "utf-8")) as Record<string, string>;
        const index = new Map<string, string>();
        for (const [key, value] of Object.entries(mapping)) {
            const from = new URL(key);
            const to = new URL(value);
            const fromPath = from.pathname + from.search;
            if (!index.has(fromPath)) index.set(fromPath, to.pathname + to.search);
        }
        oldCategoryMappingCache = index;
    }
    return oldCategoryMappingCache;
};



export const getServerSideProps: GetServerSideProps = async (context) => {
    const slug = context.params?.slug as string;
    const rawPage = context.query.page;
    const page = rawPage ? Number(rawPage) : 1;

    const { id, type } = context.query;


    // 🔹 Check for old category redirect
    if (slug === "category" && id && type) {
        try {
            // Construct current path relative to host
            const currentPath = `/category?id=${id}&type=${type}&page=${page}`;
            const redirectUrl = getOldCategoryMapping().get(currentPath) ?? null;

            if (redirectUrl) {
                console.log(`Redirecting old → ${currentPath} → ${redirectUrl}`);
                return {
                    redirect: {
                        destination: redirectUrl,
                        permanent: true,
                    },
                };
            } else {
                console.warn(`No mapping found for ${currentPath}`);
                return { notFound: true };
            }
        } catch (err) {
            console.error("Mapping file read failed:", err);
            return { notFound: true };
        }
    }
    try {
        const newslug = getOldUrlMapping()[slug];
        if (newslug) {
            console.log(`Redirecting old → /${slug} → ${slug}`);
            const newurl = `https://blumenit.com/${newslug}`

            return {
                redirect: {
                    destination: newurl,
                    permanent: true,
                },
            };
        }
    } catch (err) {
        console.error("Mapping file read failed:", err);
        return { notFound: true };
    }
    // 🔹 Redirect to clean URL if page=1
    if (rawPage === "1") {
        return {
            redirect: {
                destination: `/${slug}`,
                permanent: true,
            },
        };
    }

    const apiUrl = `${API_BASE_URL}/page/${slug}/?page=${page}`;

    try {
        const res = await fetch(apiUrl);

        if (!res.ok) throw new Error("Not found");

        const json = await res.json();

        const type = json.type || json.results?.type;
        const data = json.data || json.results?.data;
        const count = json.count || null;

        if (!type || !data) throw new Error("Missing type or data in API response");

        return {
            props: { type, data, count, page },
        };
    } catch (err) {
        return { notFound: true };
    }
};


export default DynamicPage;

const sortOptions = [
    { label: "Price Low to High", value: 1 },
    { label: "Price High to Low", value: 2 },
];

