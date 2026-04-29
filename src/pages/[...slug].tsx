// pages/[...slug].tsx

import React, { useEffect, useState } from "react";
import { GetServerSideProps } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";

import NavbarLayout from "@component/layout/NavbarLayout";
import ProductCard1List from "@component/products/ProductCard1List";
import ProductCard9List from "@component/products/ProductCard9List";
import ProductFilterCardCat from "@component/products/ProductFilterCardCat";
import Pagination from "@component/pagination/Pagination";
import Carousel from "@component/carousel/Carousel";
import { StyledCarouselCard1CAT } from "@component/carousel-cards/CarouselCardStyle";
import { H1, H5, SemiSpan, Paragraph } from "@component/Typography";
import IconButton from "@component/buttons/IconButton";
import Icon from "@component/icon/Icon";
import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import Card from "@component/Card";
import Grid from "@component/grid/Grid";
import Hidden from "@component/hidden/Hidden";
import Sidenav from "@component/sidenav/Sidenav";
import Spinner from "@component/Spinner";
import useWindowSize from "@hook/useWindowSize";

import ProductIntro from "@component/products/ProductIntro";
import ProductDescription from "@component/products/ProductDescription";
import ProductReview from "@component/products/ProductReview";
import ProductSpecification from "@component/products/ProductSpecification";
import RelatedProducts from "@component/products/RelatedProducts";

import { API_BASE_URL, APP_URL } from "./api/hello";
import { setFilteredProducts, selectFilteredProducts } from "@redux/reducers/filteredProducts";
import {
    setCatSelected,
    setSortBy,
    restoreFiltering,
    selectCategoryItems,
} from "@redux/reducers/categoryReducer";

import { CenteredDiv } from "@component/home-1/Section1";

type PageProps = {
    type: string;
    data: any;
    count: number;
    page: number;
};

const DynamicMultiSlugPage = ({ type, data, count, page }: PageProps) => {
    const router = useRouter();
    const dispatch = useDispatch();
    const width = useWindowSize();
    const isTablet = width < 1025;

    const slug = Array.isArray(router.query.slug)
        ? router.query.slug.join("/")
        : (router.query.slug as string);

    const { sortBy } = useSelector(selectCategoryItems);
    const { filteredProducts, loading } = useSelector(selectFilteredProducts);
    const [view, setView] = useState("grid");
    const [filterStart, setFilterStart] = useState(false);
    const [filterOption, setFilterOption] = useState<any>([]);

    const [selectedOption, setSelectedOption] = useState("specifications");
    const handleOptionClick = (opt: string) => () => setSelectedOption(opt);

    useEffect(() => {
        if (type === "category" && "product_list" in data) {
            dispatch(setFilteredProducts(data.product_list));
            dispatch(setCatSelected(data));
        }
    }, [type, data, dispatch]);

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
    }, [type]);

    const pagecount = count && count / 20;

    const decodeHtml = (html: string) => {
        if (typeof window === "undefined") return html;
        const txt = document.createElement("textarea");
        txt.innerHTML = html;
        return txt.value;
    };

    return (
        <div>
            <Head>
                <title>{data?.meta_title || data?.details?.meta_title}</title>
                <meta
                    name="title"
                    content={data?.meta_title || data?.details?.meta_title || data?.title || data?.details?.title || ""}
                />
                <meta
                    name="description"
                    content={data?.meta_description || data?.details?.meta_description || ""}
                />
                <meta
                    name="keywords"
                    content={
                        data?.details?.used_keywords ||
                        data?.meta_keyword ||
                        data?.details?.meta_keyword ||
                        ""
                    }
                />
                <meta property="og:url" content={`${APP_URL}/${slug}`} />
                <meta
                    property="og:title"
                    content={data?.meta_title || data?.details?.meta_title || data?.title || data?.details?.title}
                />
                <meta
                    property="og:description"
                    content={data?.meta_description || data?.details?.meta_description || ""}
                />
                <meta property="og:image" content={type === "product" && data.product_images?.[0]?.file ? data.product_images[0].file : "/Blumen-IT.png"} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
            </Head>

            {type === "product" ? (
                <>
                    <ProductIntro {...data} />

                    <FlexBox borderBottom="1px solid" borderColor="gray.400" mt="80px" mb="26px">
                        <H5
                            className="cursor-pointer"
                            mr="25px"
                            p="4px 10px"
                            color={selectedOption === "specifications" ? "customColors.base" : "text.muted"}
                            borderBottom={selectedOption === "specifications" && "2px solid"}
                            borderColor="customColors.base"
                            onClick={handleOptionClick("specifications")}
                        >
                            Specifications
                        </H5>

                        <H5
                            className="cursor-pointer"
                            mr="25px"
                            p="4px 10px"
                            color={selectedOption === "description" ? "primary.main" : "text.muted"}
                            borderBottom={selectedOption === "description" && "2px solid"}
                            borderColor="primary.main"
                            onClick={handleOptionClick("description")}
                        >
                            Description
                        </H5>

                        <H5
                            className="cursor-pointer"
                            p="4px 10px"
                            color={selectedOption === "review" ? "primary.main" : "text.muted"}
                            borderBottom={selectedOption === "review" && "2px solid"}
                            borderColor="primary.main"
                            onClick={handleOptionClick("review")}
                        >
                            Review {data?.product_reviews && `(${data?.product_reviews?.length})`}
                        </H5>
                    </FlexBox>

                    <Box mb="50px">
                        {selectedOption === "description" && <ProductDescription {...data} />}
                        {selectedOption === "review" && <ProductReview {...data} />}
                        {selectedOption === "specifications" && <ProductSpecification {...data} />}
                    </Box>

                    <RelatedProducts data={data?.related_products || []} />
                </>
            ) : (
                <Box mt="40px">
                    {data?.category_banner_data?.length > 0 && (
                        <Carousel
                            totalSlides={data?.category_banner_data?.length}
                            visibleSlides={1}
                            infinite={true}
                            autoPlay={true}
                            showDots={true}
                            showArrow={false}
                            spacing="0px"
                        >
                            {data.category_banner_data.map((item: any, ind: number) => (
                                <StyledCarouselCard1CAT key={ind}>
                                    <div
                                        className="image-holder"
                                        style={{
                                            backgroundImage: `url(${item?.file})`,
                                        }}
                                    ></div>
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

                        <FlexBox
                            flex="1 1 40%"
                            flexWrap="wrap"
                            alignItems="center"
                            justifyContent="flex-end"
                            minWidth="300px"
                        >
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
                            <CenteredDiv>
                                <Spinner />
                            </CenteredDiv>
                        ) : (
                            <Grid item lg={9} xs={12}>
                                {view === "grid" ? (
                                    <ProductCard1List title={data} />
                                ) : (
                                    <ProductCard9List title={data} />
                                )}

                                <div
                                    className="category-info"
                                    dangerouslySetInnerHTML={{
                                        __html: decodeHtml(data.details?.details_1),
                                    }}
                                ></div>

                                <FlexBox flexWrap="wrap" justifyContent="space-between" alignItems="center" mt="32px">
                                    <SemiSpan>
                                        Showing {data.product_list?.length} of {count} Products
                                    </SemiSpan>
                                    <Pagination
                                        pageCount={pagecount}
                                        categoriesData={filteredProducts}
                                        id={data.details?.id}
                                        slug={slug}
                                        page3={page}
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

DynamicMultiSlugPage.layout = NavbarLayout;

export const getServerSideProps: GetServerSideProps = async (context) => {
    const slugArray = context.params?.slug as string[];
    const slug = slugArray.join("/");
    const rawPage = context.query.page;
    const page = rawPage ? Number(rawPage) : 1;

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

export default DynamicMultiSlugPage;

const sortOptions = [
    { label: "Price Low to High", value: 1 },
    { label: "Price High to Low", value: 2 },
];
