import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import NavbarLayout from "@component/layout/NavbarLayout";
// import AvailableShops from "@component/products/AvailableShops";
// import FrequentlyBought from "@component/products/FrequentlyBought";
import ProductDescription from "@component/products/ProductDescription";
import ProductIntro from "@component/products/ProductIntro";
import ProductReview from "@component/products/ProductReview";
import ProductSpecification from "@component/products/ProductSpecification";
import RelatedProducts from "@component/products/RelatedProducts";
import { H5 } from "@component/Typography";
import React, { useState } from "react";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL, APP_URL } from "pages/api/hello";
import Head from "next/head";
import { useRouter } from "next/router";

const ProductDetails = ({
  product,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
   
  const [selectedOption, setSelectedOption] = useState("specifications");

  const handleOptionClick = (opt) => () => {
    setSelectedOption(opt);
  };
  const router = useRouter();
  const shareUrl = `${APP_URL}/product/${router.query.slug}`;

  return (
    <div>
      <Head>
        <title>{product.title}</title>
        <meta name="description" content={product.meta_description} />
        <meta name="keywords" content={product.meta_keyword ? product.meta_keyword : ''} />
        <meta property="og:url" content={shareUrl} />
        <meta property="og:title" content={product.meta_title} />
        <meta property="og:description" content={product.meta_description} />
        <meta
          property="og:image"
          content="/og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
      </Head>
      <ProductIntro {...product} />

      <FlexBox
        borderBottom="1px solid"
        borderColor="gray.400"
        mt="80px"
        mb="26px"
      >
        <H5
          className="cursor-pointer"
          mr="25px"
          p="4px 10px"
          color={
            selectedOption === "specifications"
              ? "customColors.base"
              : "text.muted"
          }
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
          color={
            selectedOption === "description" ? "primary.main" : "text.muted"
          }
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
          {product?.product_reviews && `(${product?.product_reviews?.length})`}
        </H5>
      </FlexBox>

      <Box mb="50px">
        {selectedOption === "description" && (
          <ProductDescription {...product} />
        )}
        {selectedOption === "review" && <ProductReview {...product} />}
        {selectedOption === "specifications" && (
          <ProductSpecification {...product} />
        )}
      </Box>

      {/* <FrequentlyBought /> */}

      {/* <AvailableShops /> */}

      <RelatedProducts
        data={product?.related_products && product?.related_products}
      />
    </div>
  );
};

ProductDetails.layout = NavbarLayout;

export default ProductDetails;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const slug = context.query.slug;

  const [productRes] = await Promise.all([
    fetch(`${API_BASE_URL}/product-details/${slug}/`),
  ]);
  const [product] = await Promise.all([productRes.json()]);
  return { props: { product } };
};
