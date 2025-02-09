import Box from "@component/Box";
import IconButton from "@component/buttons/IconButton";
import Card from "@component/Card";

import Carousel from "@component/carousel/Carousel";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import Hidden from "@component/hidden/Hidden";
import Icon from "@component/icon/Icon";
import NavbarLayout from "@component/layout/NavbarLayout";
import ProductCard1List from "@component/products/ProductCard1List";
import ProductCard9List from "@component/products/ProductCard9List";

import Sidenav from "@component/sidenav/Sidenav";
import { H1, Paragraph, SemiSpan } from "@component/Typography";
import React, { useCallback, useState, useEffect } from "react";

import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import useWindowSize from "@hook/useWindowSize";
import Pagination from "@component/pagination/Pagination";

import { useDispatch } from "react-redux";

import ProductFilterCardCat from "@component/products/ProductFilterCardCat";
import { useSelector } from "react-redux";

import Spinner from "@component/Spinner";
import {
    selectFilteredProducts,
    setFilteredProducts,
} from "@redux/reducers/filteredProducts";
import {
    setCatSelected,
    setSortBy,
    restoreFiltering,
    selectCategoryItems,
} from "@redux/reducers/categoryReducer";
import { CenteredDiv } from "@component/home-1/Section1";
import { useRouter } from "next/dist/client/router";
import Typography from "@component/Typography";
import { StyledCarouselCard1CAT } from "@component/carousel-cards/CarouselCardStyle";

const ProductSearchResult = ({
         categoriesData,
         id,
         slug,
         type,
         pageType,
         page,
         titleData,
     }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
    const [filterOption, setFilterOption] = useState<any>([]);
    const dispatch = useDispatch();
    const { filteredProducts, count, loading } = useSelector(
        selectFilteredProducts
    );
    const { sortBy } = useSelector(selectCategoryItems);
    const { query } = useRouter();
    const [filterStart, setFilterStart] = useState(false);


    useEffect(() => {
        dispatch(setCatSelected(titleData && titleData));


    }, [titleData, categoriesData]);

    useEffect(() => {
        dispatch(setFilteredProducts(categoriesData));
        if (type === "cate" || type === "category") {
            fetch(`${API_BASE_URL}/filtering-attributes/${slug}/category/`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.msg) {
                        setFilterOption(null);
                    } else {
                        setFilterOption(data);
                    }
                });
        } else if (type === "sub" || type === "sub_category") {
            fetch(`${API_BASE_URL}/filtering-attributes/${slug}/sub_category/`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.msg) {
                        setFilterOption(null);
                    } else {
                        setFilterOption(data);
                    }
                });
        } else if (type === "child" || type === "sub_sub_category") {
            fetch(`${API_BASE_URL}/filtering-attributes/${slug}/sub_sub_category/`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.msg) {
                        setFilterOption(null);
                    } else {
                        setFilterOption(data);
                    }
                });
        }
    }, [query]);

    useEffect(() => {
        dispatch(restoreFiltering());
    }, [id, type]);

    const [view, setView] = useState("grid");
    const width = useWindowSize();
    const isTablet = width < 1025;

    const toggleView = useCallback(
        (v) => () => {
            setView(v);
        },
        []
    );
    var pagecount = count && count / 20;

    return (
        <Box mt="-48px">
            {/* <ToastContainer containerId="g" draggable={false} /> */}
            {titleData?.category_banner_data && (
                <Carousel
                    totalSlides={titleData?.category_banner_data?.length}
                    visibleSlides={1}
                    infinite={true}
                    autoPlay={true}
                    showDots={true}
                    showArrow={false}
                    spacing="0px"
                >
                    {titleData?.category_banner_data?.map((item: any, ind: any) => (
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
                elevation={5}
                as={Card}
            >
                <H1 fontSize={25} fontWeight={500}>
                    {titleData.title}
                </H1>
                <FlexBox alignItems="center" flexWrap="wrap">

                    <Paragraph color="text.muted" mr="1rem">
                        Sort By :
                    </Paragraph>
                    <Box flex="1 1 0" mr="1.75rem" minWidth="150px">

                        <select
                            style={{
                                width: "100%",
                                height: "40.5px",
                                border: "1px solid #e5e5e5",
                                borderRadius: "5px",
                                padding: "0 10px",
                                fontSize: "14px",
                                color: "#666666",
                                outline: "none",
                            }}
                            value={sortBy}
                            onChange={(e) => {
                                setFilterStart(true);
                                dispatch(setSortBy(e.target.value));
                            }}
                        >
                            <option value={0}>Select....</option>
                            {sortOptions.map((country) => (
                                <option key={country.value} value={country.value}>
                                    {country.label}
                                </option>
                            ))}
                        </select>
                    </Box>

                    <Paragraph color="text.muted" mr="0.5rem">
                        View:
                    </Paragraph>
                    <IconButton size="small" onClick={toggleView("grid")}>
                        <Icon
                            variant="small"
                            defaultcolor="auto"
                            color={view === "grid" ? "primary" : "inherit"}
                        >
                            grid
                        </Icon>
                    </IconButton>
                    <IconButton size="small" onClick={toggleView("list")}>
                        <Icon
                            variant="small"
                            defaultcolor="auto"
                            color={view === "list" ? "primary" : "inherit"}
                        >
                            menu
                        </Icon>
                    </IconButton>

                    {isTablet && (
                        <Sidenav
                            position="left"
                            scroll={true}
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
                                titleData={titleData}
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
                        titleData={titleData}
                    />
                </Hidden>
                {loading ? (
                    <CenteredDiv>
                        <Spinner />
                    </CenteredDiv>
                ) : (
                    <Grid item lg={9} xs={12}>
                        {view === "grid" ? (
                            <ProductCard1List title={titleData} />
                        ) : (
                            <ProductCard9List title={titleData} />
                        )}
                        <FlexBox
                            flexWrap="wrap"
                            justifyContent="space-between"
                            alignItems="center"
                            mt="32px"
                        >
                            <SemiSpan>
                                Showing {filteredProducts?.length} of {count} Products
                            </SemiSpan>
                            <Pagination
                                pageCount={pagecount}
                                categoriesData={filteredProducts && filteredProducts}
                                id={id}
                                pageType="category"
                                slug={slug}
                                page3={page}
                            />
                        </FlexBox>
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

const sortOptions = [
    // { label: "Relevance", value: "Relevance" },
    // { label: "Date", value: "Date" },
    { label: "Price Low to High", value: 1 },
    { label: "Price High to Low", value: 2 },
];


ProductSearchResult.layout = NavbarLayout;
export default ProductSearchResult;

export const getServerSideProps = async ({ params, query }) => {
    const { slug } = params;
    const { page = 1 } = query;

    try {
        const categoriesRes = await fetch(`${API_BASE_URL}/product-list-by-category/${slug}/20/?page=${page}`);
        if (!categoriesRes.ok) throw new Error(`HTTP error! Status: ${categoriesRes.status}`);
        const categoriesData = await categoriesRes.json();

        const titleRes = await fetch(`${API_BASE_URL}/only-title/?slug=${slug}&type=category`);
        if (!titleRes.ok) throw new Error(`HTTP error! Status: ${titleRes.status}`);
        const titleData = await titleRes.json();

        return {
            props: { categoriesData, page, titleData, slug },
        };
    } catch (error) {
        return { props: { categoriesData: [], page, titleData: null } };
    }
};
