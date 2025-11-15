// import Section12 from "../components/home-1/Section12";
//feature Categories Page import

// popular products

// Product Banner

// featured Product
import FeaturedProducts from "@component/home-1/FeaturedProducts";
// product Banner2
import ProductBanner2 from "@component/home-1/ProductBanner2";
// productBanner 3
import ProductBanner3 from "@component/home-1/ProductBanner3";

// import PopularProducts from "@component/home-1/PopularProducts";
import ProductBanner from "@component/home-1/ProductBanner";
import AllBrands from "@component/home-1/AllBrands";
import NavbarLayout from "@component/layout/NavbarLayout";
import Box from "@component/Box";
import GamingHeader from "@component/gaming/GamingHeader";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import { HomeApiProps } from "@redux/types/apiProps";
import GamingPopularProducts from "@component/home-1/GamingPopularProducts";
import { useAppSelector } from "@redux/hooks";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { storeGamingPopularProducts } from "@redux/reducers/homeReducer";

const IndexPage = ({
  essential_data,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();
  const selectedId1 = useSelector((state: any) => state.homeData.selectedGaming);
  const popular_productData = useAppSelector((state)=>state.homeData.gamingPopularProducts)

  useEffect(() => {

    if (selectedId1 !== 0 && selectedId1 !== undefined && selectedId1 !== null) {
      const fetchPopularProducts = async () => {
        try {
          const res = await fetch(
            `${API_BASE_URL}/gaming-product-list-by-category-popular-products/${selectedId1}/sub_category/1/`
          );
          const data= await res.json();
          dispatch(storeGamingPopularProducts(data?.results));
        } catch (error) {
          dispatch(storeGamingPopularProducts(essential_data?.popular_product));
        }
        
      }
      fetchPopularProducts();
    }else{
      dispatch(storeGamingPopularProducts(essential_data?.popular_product));
    }
  }, [selectedId1]);

  return (
    <>
      <Box>
        <GamingHeader
          data={essential_data?.slider_images}
          data2={essential_data?.categories_with_logo_serializer}
        />

        <GamingPopularProducts
          data={popular_productData && popular_productData}
          data2={
            essential_data?.popular_categories_serializer &&
            essential_data?.popular_categories_serializer
          }
        />
        <ProductBanner
          data={essential_data?.poster_under_popular_products_data_serializer}
        />
        <FeaturedProducts
          data={essential_data?.featured_products && essential_data?.featured_products}
        />
        {/* <AllFeaturedProducts data={data?.featured_products} /> */}
        <ProductBanner2
          data={essential_data?.poster_under_featured_products_data_serializer}
        />
        <ProductBanner3 data={essential_data?.single_row_data_serializer} />
        <AllBrands data={essential_data?.brand_list && essential_data?.brand_list}/>
      </Box>
    </>
  );
};

IndexPage.layout = NavbarLayout;

export default IndexPage;

export const getServerSideProps: GetServerSideProps = async () => {
  const res = await fetch(`${API_BASE_URL}/gaming-data/`);
  const data: HomeApiProps = await res.json();

  const essential_data :HomeApiProps = {
    ...data,
    popular_product: data?.popular_product.map(({id,offer_discount_price,offer_discount_price_type,price,title, thumbnail,vat,total_quantity,offer_discount_id,availibility_upcoming_status,is_new,slug })=>({
      id,offer_discount_price,offer_discount_price_type,price,title, thumbnail,vat,total_quantity,offer_discount_id,availibility_upcoming_status,is_new,slug
    })),
     featured_products: data.featured_products.map(({id,offer_discount_price,offer_discount_price_type,price,title, thumbnail,vat,total_quantity,offer_discount_id,availibility_upcoming_status,is_new,slug })=>({
      id,offer_discount_price,offer_discount_price_type,price,title, thumbnail,vat,total_quantity,offer_discount_id,availibility_upcoming_status,is_new,slug
    }))
  };
  return { props: { essential_data } };
};
