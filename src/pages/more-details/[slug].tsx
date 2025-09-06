import { useRouter } from "next/router";
import { GetServerSideProps } from "next";
import styled from "styled-components";
import Box from "@component/Box";
import FlexBox from "@component/FlexBox";
import { Paragraph } from "@component/Typography";
import ProductCard19 from "@component/product-cards/ProductCard19";
import { SingleProductProps } from "@models/apiProps";
import {API_BASE_URL} from "../api/hello";
import NavbarLayout from "@component/layout/NavbarLayout";
import Link from "next/link";

// Styled grid
const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr); /* 6 per row */
  gap: 1rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

type MoreDetailsPageProps = {
    title: string;
    products: SingleProductProps[];
    slug: string;
};

const MoreDetailsPage = ({ title, products, slug }: MoreDetailsPageProps) => {
    if (!products || products.length === 0) {
        return <Paragraph>No products found for {title}</Paragraph>;
    }

    return (
        <Box padding="2rem">
            <FlexBox
                alignItems="center"
                justifyContent="space-between"
                flexWrap="wrap"
                mb="1.5rem"
            >
                <h1
                    style={{
                        fontSize: "28px",
                        fontFamily: "montserrat",
                        fontWeight: "bold",
                    }}
                >
                    {title}
                </h1>
                {/* ✅ Back to Home Page option */}
                <Link href={`/#${slug}`} passHref>
                    <a
                        style={{
                            fontSize: "14px",
                            color: "#0070f3",
                            textDecoration: "underline",
                            cursor: "pointer",
                            fontFamily: "montserrat",
                        }}
                    >
                        Back to {title} Section
                    </a>
                </Link>
            </FlexBox>

            <ProductsGrid>
                {products.map((product) => (
                    <ProductCard19 key={product.id} {...product} />
                ))}
            </ProductsGrid>
        </Box>
    );
};

MoreDetailsPage.layout = NavbarLayout;

export default MoreDetailsPage;


export const getServerSideProps: GetServerSideProps = async (context) => {
    const { slug } = context.params as { slug: string };

    // Convert slug back to title (example: "featured-monitor" → "Featured Monitor")
    const sectionTitle = slug
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

    // Fetch your data (replace with real API request)
    const res = await fetch(`${API_BASE_URL}/home-data/`);
    const data = await res.json();

    // Find matching section
    const section = data?.home_sections?.find(
        (s: any) => s.title.toLowerCase() === sectionTitle.toLowerCase()
    );

    return {
        props: {
            title: section?.title || sectionTitle,
            products: section?.product_data || [],
            slug,
        },
    };
};
