import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import NavbarLayout from "@component/layout/NavbarLayout";
import ProductDescription from "@component/products/ProductDescription";
import ProductIntro from "@component/products/ProductIntro";
import ProductReview from "@component/products/ProductReview";
import ProductSpecification from "@component/products/ProductSpecification";
import RelatedProducts from "@component/products/RelatedProducts";
import { H5 } from "@component/Typography";
import React, { useState } from "react";
import { GetServerSideProps } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import {API_BASE_URL, APP_URL} from "./api/hello";

import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import Spinner from "@component/Spinner";
import { selectFilteredProducts, setFilteredProducts } from "@redux/reducers/filteredProducts";
import { setCatSelected, setSortBy, restoreFiltering, selectCategoryItems } from "@redux/reducers/categoryReducer";
import useWindowSize from "@hook/useWindowSize";
import Pagination from "@component/pagination/Pagination";
import { CenteredDiv } from "@component/home-1/Section1";
import { H1, Paragraph, SemiSpan } from "@component/Typography";
import ProductFilterCardCat from "@component/products/ProductFilterCardCat";
import { StyledCarouselCard1CAT } from "@component/carousel-cards/CarouselCardStyle";
import Sidenav from "@component/sidenav/Sidenav";
import IconButton from "@component/buttons/IconButton";
import Icon from "@component/icon/Icon";
import ProductCard1List from "@component/products/ProductCard1List";
import ProductCard9List from "@component/products/ProductCard9List";
import Carousel from "@component/carousel/Carousel";
import Grid from "@component/grid/Grid";
import Hidden from "@component/hidden/Hidden";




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
        product_reviews?: any[];
        related_products?: any[];
    };
};

/*type CategoryType = {
    type: "category";
    data: {
        id: number;
        title: string;
        slug: string;
        subtitle: string;
        icon: string;
        banner: string;
    };
};*/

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
        };
        product_list: any[]; // Ideally replace with a typed `Product[]`
        category_banner_data: any[]; // Add structure if needed
        title: string;
    };
};


type PageProps = ProductType | CategoryType;

const DynamicPage = ({ type, data }: PageProps) => {
    const [selectedOption, setSelectedOption] = useState("specifications");
    const router = useRouter();
    const shareUrl = `${APP_URL}/${router.query.slug}`;

    const handleOptionClick = (opt: string) => () => {
        setSelectedOption(opt);
    };

    return (
        <div>
            <Head>
                <title>{data.title}</title>
                <meta name="description" content={"short_description" in data ? data.short_description : data.subtitle} />
                <meta name="keywords" content={"meta_keyword" in data && data.meta_keyword ? data.meta_keyword : ""} />
                <meta property="og:url" content={shareUrl} />
                <meta property="og:title" content={"meta_title" in data ? data.meta_title : data.title} />
                <meta
                    property="og:description"
                    content={"meta_description" in data ? data.meta_description : ""}
                />
                <meta property="og:image" content="/og-image.jpg" />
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
                            onClick={handleOptionClick("review")}
                            borderBottom={selectedOption === "review" && "2px solid"}
                            borderColor="primary.main"
                        >
                            Review{" "}
                            {data?.product_reviews && `(${data?.product_reviews?.length})`}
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
                    <h1>{data.details.title}</h1>
                    {data.details.subtitle && <p>{data.details.subtitle}</p>}

                    <FlexBox flexWrap="wrap" gap="20px">
                        {data.product_list.map((product: any) => (
                            <Box key={product.id} width="100%" maxWidth="300px" border="1px solid #eee" p="10px" borderRadius="8px">
                                <img
                                    src={`http://68.183.222.20:3008${product.thumbnail}`}
                                    alt={product.title}
                                    style={{ width: "100%", height: "auto", objectFit: "cover" }}
                                />
                                <H5 mt="10px">{product.title}</H5>
                                <p><strong>Price:</strong> AED {product.price_after_offer_discount ?? product.price}</p>
                                <p style={{ fontSize: "0.9rem", color: "#666" }}>{product.short_description}</p>
                            </Box>
                        ))}
                    </FlexBox>

                </Box>

            )}
        </div>
    );
};

DynamicPage.layout = NavbarLayout;

export const getServerSideProps: GetServerSideProps = async (context) => {
    const slug = context.params?.slug as string;
    const apiUrl = `${API_BASE_URL}/page/${slug}/`;

    try {
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error("Not found");

        const json = await res.json();

        // Support either top-level or nested "results"
        const type = json.type || json.results?.type;
        const data = json.data || json.results?.data;

        if (!type || !data) {
            throw new Error("Missing type or data in API response");
        }

        return {
            props: {
                type,
                data,
            },
        };
    } catch (err) {
        return {
            notFound: true,
        };
    }
};



export default DynamicPage;







