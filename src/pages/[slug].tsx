import React, { useState, useEffect } from "react";
import { GetServerSideProps } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import Carousel from "@component/carousel/Carousel";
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
import ProductReview from "@component/products/ProductReview";
import ProductSpecification from "@component/products/ProductSpecification";
import RelatedProducts from "@component/products/RelatedProducts";
import Sidenav from "@component/sidenav/Sidenav";
import Spinner from "@component/Spinner";
import Pagination from "@component/pagination/Pagination";
import { H5, H1, H2, Paragraph, SemiSpan } from "@component/Typography";
import ProductCard1List from "@component/products/ProductCard1List";
import ProductCard9List from "@component/products/ProductCard9List";
import ProductFilterCardCat from "@component/products/ProductFilterCardCat";
import useWindowSize from "@hook/useWindowSize";
import { useDispatch, useSelector } from "react-redux";
import { APP_URL, API_BASE_URL } from "./api/hello";
import fs from "fs";
import path from "path"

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

type PageProps = (ProductType | CategoryType) & { count: number; page: number };

// ------------------------- COMPONENT ---------------------------

const DynamicPage = ({ type, data, count }: PageProps) => {
    const availability =
    data?.quantity > 0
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

    const [selectedOption, setSelectedOption] = useState("specifications");
    const router = useRouter();
    const shareUrl = `${APP_URL}/${router.query.slug}`;
    const dispatch = useDispatch();
    const width = useWindowSize();
    const isTablet = width < 1025;

    const { sortBy } = useSelector(selectCategoryItems);
    const [filterOption, setFilterOption] = useState<any>([]);
    const [filterStart, setFilterStart] = useState(false);
    const page = Number(router.query.page || 1);
    const slug = router.query.slug as string;

    // Inject Category Data to Redux on mount
    useEffect(() => {
        if (type === "category" && "product_list" in data) {
            dispatch(setFilteredProducts(data.product_list));
            dispatch(setCatSelected(data));
        }
    }, [type, data, dispatch]);
    const { filteredProducts, loading } = useSelector(selectFilteredProducts);
    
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

    useEffect(() => {
        if (type === "category") dispatch(restoreFiltering());
    }, [type, data]);

    const handleOptionClick = (opt: string) => () => setSelectedOption(opt);
    const toggleView = (v) => () => setView(v);
    const [view, setView] = useState("grid");

    const pagecount = count && count / 20;

    const decodeHtml = (html: string): string => {
        if (!html || typeof html !== "string") return "";

        // Step 1: Basic entity decode (SSR-safe)
        let clean = html
            .replace(/</g, "<")
            .replace(/>/g, ">")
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

        // Step 4: Optional — normalize extra whitespace
        clean = clean.replace(/\s+/g, " ").trim();

        return clean;
    };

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
                    {data.meta_description && (
                        <Box flex="1 1 100%" minWidth="300px" pb="50px">
                            <H2 fontSize={16} fontWeight={500} className="product-meta-description">
                                {data.meta_description}
                            </H2>
                        </Box>
                    )}

                    <ProductIntro {...data} />

                    <div
                        className="category-info"
                        dangerouslySetInnerHTML={{
                            __html: decodeHtml(data.details_1),
                        }}
                    ></div>


                    {/* <FlexBox borderBottom="1px solid" borderColor="gray.400" mt="80px" mb="26px" minWidth={0}>
                        <H5 className="cursor-pointer" mr="5px" p="4px 10px"
                            color={selectedOption === "specifications" ? "customColors.base" : "text.muted"}
                            borderBottom={selectedOption === "specifications" && "2px solid"}
                            borderColor="customColors.base"
                            onClick={handleOptionClick("specifications")}>
                            Specifications
                        </H5>

                        <H5 className="cursor-pointer" mr="5px" p="4px 10px"
                            color={selectedOption === "description" ? "primary.main" : "text.muted"}
                            borderBottom={selectedOption === "description" && "2px solid"}
                            borderColor="primary.main"
                            onClick={handleOptionClick("description")}>
                            Description
                        </H5>

                        <H5 className="cursor-pointer" p="4px 10px"
                            color={selectedOption === "review" ? "primary.main" : "text.muted"}
                            borderBottom={selectedOption === "review" && "2px solid"}
                            borderColor="primary.main"
                            onClick={handleOptionClick("review")}>
                            Review {data?.product_reviews && `(${data?.product_reviews?.length})`}
                        </H5>
                    </FlexBox> */}

                    <Box mb="50px">
                        <ProductSpecification {...data} />
                         <ProductDescription {...data} />
                         <ProductReview {...data} />

                    </Box>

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
                                    value={sortBy}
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

                            {isTablet && (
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
                            )}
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

                        {loading ? (
                            <CenteredDiv><Spinner /></CenteredDiv>
                        ) : (
                            <Grid item lg={9} xs={12}>
                                {view === "grid" ? <ProductCard1List title={data} /> : <ProductCard9List title={data} />}

                                <div
                                    className="category-info"
                                    dangerouslySetInnerHTML={{
                                        __html: decodeHtml(data.details?.details_1),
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



export const getServerSideProps: GetServerSideProps = async (context) => {
    const slug = context.params?.slug as string;
    const rawPage = context.query.page;
    const page = rawPage ? Number(rawPage) : 1;

    const { id, type } = context.query;


    // 🔹 Check for old category redirect
    if (slug === "category" && id && type) {
        try {
            const filePath = path.join(process.cwd(), "public", "old_category_mapping.json");
            const fileContents = fs.readFileSync(filePath, "utf-8");
            const mapping = JSON.parse(fileContents);

            // Construct current path relative to host
            const currentPath = `/category?id=${id}&type=${type}&page=${page}`;
            let redirectUrl: string | null = null;

            for (const [key, value] of Object.entries(mapping)) {
                const urlObj = new URL(key);
                if (urlObj.pathname + urlObj.search === currentPath) {
                    const dest = new URL(value as string);
                    redirectUrl = dest.pathname + dest.search;
                    break;
                }
            }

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
        const filePath = path.join(process.cwd(), "public", "oldurl_mapping.json");
        const fileContents = fs.readFileSync(filePath, "utf-8");
        const mapping = JSON.parse(fileContents);
        const newslug = mapping[`${slug}`];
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

