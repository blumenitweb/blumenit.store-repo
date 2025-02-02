// pages/category/[slug].tsx

import React from "react";
import { useRouter } from "next/router";
import { API_BASE_URL } from "pages/api/hello"; // Make sure this is correct
import Box from "@component/Box";
import Grid from "@component/grid/Grid";
import FlexBox from "@component/FlexBox";
import { H1, Paragraph } from "@component/Typography";
import ProductCard1List from "@component/products/ProductCard1List"; // Your product card components
import ProductCard9List from "@component/products/ProductCard9List";
import Pagination from "@component/pagination/Pagination";
import Spinner from "@component/Spinner";
import useWindowSize from "@hook/useWindowSize"; // Custom hook to manage window size
import { useDispatch, useSelector } from "react-redux"; // For state management
import NavbarLayout from "@component/layout/NavbarLayout";
import Carousel from "@component/carousel/Carousel";
import { StyledCarouselCard1CAT } from "@component/carousel-cards/CarouselCardStyle";
import IconButton from "@component/buttons/IconButton";
import Icon from "@component/icon/Icon";
import Hidden from "@component/hidden/Hidden";
import ProductFilterCardCat from "@component/products/ProductFilterCardCat";
import { selectFilteredProducts, setFilteredProducts } from "@redux/reducers/filteredProducts";
import { setCatSelected, setSortBy, restoreFiltering, selectCategoryItems } from "@redux/reducers/categoryReducer";
import { CenteredDiv } from "@component/home-1/Section1";
import Card from "@component/Card";

// Dynamic Page Component
const ProductSearchResult = ({ categoriesData, page, titleData }) => {
    const [filterOption, setFilterOption] = React.useState([]);
    const dispatch = useDispatch();
    const { filteredProducts, count, loading } = useSelector(selectFilteredProducts);
    const { sortBy } = useSelector(selectCategoryItems);
    const router = useRouter();
    const { slug } = router.query;  // Get slug from URL
    const [filterStart, setFilterStart] = React.useState(false);

    React.useEffect(() => {
        dispatch(setCatSelected(titleData));
        dispatch(setFilteredProducts(categoriesData));
    }, [titleData, categoriesData]);

    React.useEffect(() => {
        dispatch(restoreFiltering());
    }, [slug]);

    const [view, setView] = React.useState("grid");
    const width = useWindowSize();
    const isTablet = width < 1025;

    const toggleView = React.useCallback(
        (v) => () => {
            setView(v);
        },
        []
    );

    return (
        <Box mt="-48px">
            {titleData?.category_banner_data && (
                <Carousel totalSlides={titleData.category_banner_data.length} visibleSlides={1} autoPlay={true}>
                    {titleData.category_banner_data.map((item, ind) => (
                        <StyledCarouselCard1CAT key={ind}>
                            <div className="image-holder" style={{ backgroundImage: `url(${item.file})` }}></div>
                        </StyledCarouselCard1CAT>
                    ))}
                </Carousel>
            )}
            <FlexBox p="1.25rem" flexWrap="wrap" justifyContent="space-between" alignItems="center" mb="55px" as={Card}>
                <H1 fontSize={25} fontWeight={500}>
                    {titleData?.title || "Default Title"}
                </H1>
                <FlexBox alignItems="center" flexWrap="wrap">
                    <Paragraph color="text.muted" mr="1rem">Sort By:</Paragraph>
                    <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
                        <option value={0}>Select...</option>
                        <option value={1}>Price Low to High</option>
                        <option value={2}>Price High to Low</option>
                    </select>
                    <Paragraph color="text.muted" mr="0.5rem">View:</Paragraph>
                    <IconButton size="small" onClick={toggleView("grid")}>
                        <Icon color={view === "grid" ? "primary" : "inherit"}>grid</Icon>
                    </IconButton>
                    <IconButton size="small" onClick={toggleView("list")}>
                        <Icon color={view === "list" ? "primary" : "inherit"}>menu</Icon>
                    </IconButton>
                </FlexBox>
            </FlexBox>
            <Grid container spacing={6}>
                <Hidden as={Grid} item lg={3} xs={12} down={1024}>
                    <ProductFilterCardCat filterStart={filterStart} setFilterStart={setFilterStart} filterOption={filterOption} />
                </Hidden>
                {loading ? (
                    <CenteredDiv><Spinner /></CenteredDiv>
                ) : (
                    <Grid item lg={9} xs={12}>
                        {view === "grid" ? <ProductCard1List title={titleData} /> : <ProductCard9List title={titleData} />}
                        <Pagination pageCount={Math.ceil(count / 20)} categoriesData={filteredProducts} page={page} />
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

ProductSearchResult.layout = NavbarLayout;
export default ProductSearchResult;

export const getServerSideProps = async ({ params, query }) => {
    const { slug } = params;  // Get the dynamic slug, e.g. 'gaming' from /category/gaming
    const { page = 1 } = query;  // Get the page query parameter, default to 1

    try {
        const categoriesRes = await fetch(`${API_BASE_URL}/product-list-by-category/${slug}/20/?page=${page}`);
        if (!categoriesRes.ok) throw new Error(`HTTP error! Status: ${categoriesRes.status}`);
        const categoriesData = await categoriesRes.json();

        const titleRes = await fetch(`${API_BASE_URL}/only-title/?slug=${slug}&type=category`);
        if (!titleRes.ok) throw new Error(`HTTP error! Status: ${titleRes.status}`);
        const titleData = await titleRes.json();

        return {
            props: { categoriesData, page, titleData },
        };
    } catch (error) {
        console.error("Error fetching data:", error);
        return { props: { categoriesData: [], page, titleData: null } };
    }
};
