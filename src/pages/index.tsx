import Section1 from "../components/home-1/Section1";
// import Section12 from "../components/home-1/Section12";
//feature Categories Page import
import FeatureCategories from "../components/home-1/feature-categories/FeatureCategories";
// popular products
import PopularProducts from "../components/home-1/PopularProducts";
// Product Banner
import ProductBanner from "../components/home-1/ProductBanner";
// featured Product
import FeaturedProducts from "@component/home-1/FeaturedProducts";
// product Banner2
import ProductBanner2 from "@component/home-1/ProductBanner2";
// All Featured Product
import AllFeaturedProducts from "@component/home-1/AllFeaturedProducts";
// All Brands
import AllBrands from "../components/home-1/AllBrands";
// productBanner 3
import ProductBanner3 from "@component/home-1/ProductBanner3";
import AppLayout from "../components/layout/AppLayout";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "./api/hello";
import {
  CategoriesProps,
  HomeApiProps,
  SingleProductProps,
  // SingleProductProps,
} from "@redux/types/apiProps";
import { useDispatch } from "react-redux";
import { storeCategoryList } from "@redux/reducers/categoryReducer";
import { useEffect } from "react";
import { getselectedPopularProduct, setCompares, setHomeInfo, storePopularProducts } from "@redux/reducers/homeReducer";
import { useAppSelector } from "@redux/hooks";

const IndexPage = ({
  data,
}: // dataComPro,
  InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();

  const selectedId1 = useAppSelector(getselectedPopularProduct);
  const popular_productData = useAppSelector((state)=>state.homeData.popularProducts)

  const callApis = async () => {
    try {
      const [resCate, resCompare] = await Promise.all([
        // fetch(`${API_BASE_URL}/brand-list/1000/`),
        fetch(`${API_BASE_URL}/store-category-list/`),
        fetch(`${API_BASE_URL}/product-list-for-home-compare/`),
      ]);

      const dataCate: CategoriesProps[] = await resCate.json();
      // const dataBrand: BrandProps[] = await resBrand.json();
      const dataCompare: SingleProductProps[] = await resCompare.json();
      dispatch(setCompares(dataCompare));
      dispatch(storeCategoryList(dataCate));
      // dispatch(setBrands(dataBrand));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectedId1 !== 0 && selectedId1 !== undefined && selectedId1 !== null) {
      const fetchPopularProducts = async () => {
        try {
          const res = await fetch(
            `${API_BASE_URL}/product-list-by-category-popular-products/${selectedId1}/category/1/`
          );
          const data= await res.json();
          dispatch(storePopularProducts(data?.results));
        } catch (error) {
          dispatch(storePopularProducts(data?.popular_product));
        }
        
      }
      fetchPopularProducts();
    }else{
      dispatch(storePopularProducts(data?.popular_product));
    }
  }, [selectedId1]);

  useEffect(() => {

    dispatch(setHomeInfo(data?.single_row_data_serializer))
    callApis();
  }, [data?.single_row_data_serializer]);

  // localStorage.setItem(
  //   "HomeInfo",
  //   JSON.stringify(data?.single_row_data_serializer)
  // );
  // localStorage.setItem("colorOptions", JSON.stringify(dataComPro));
  const featured_products_length = data?.featured_products?.length;
  const first_half_featured_products = data?.featured_products?.slice(
    0,
    featured_products_length / 2
  );
  const last_half_featured_products = data?.featured_products?.slice(
    featured_products_length / 2,
    featured_products_length
  );
  return (
    <main>
      <link rel="stylesheet" type="text/css" href="/css/style.css" />
      <Section1
        data={data?.slider_images}
        data2={data?.poster_under_static_data_serializer}
        data3={data?.poster_under_carousel_data_serializer}
      />
      {/* <ToastContainer containerId="Home" draggable={false} /> */}

      <FeatureCategories data={data?.featured_categories} />
      <PopularProducts data={popular_productData} />
      <ProductBanner
        data={data?.poster_under_popular_products_data_serializer}
      />
      <FeaturedProducts
        data={first_half_featured_products && first_half_featured_products}
      />
      <ProductBanner2
        data={data?.poster_under_featured_products_data_serializer}
      />
      <AllFeaturedProducts
        data={last_half_featured_products && last_half_featured_products}
      />
      <ProductBanner3 data={data?.single_row_data_serializer} />
      <AllBrands data={data?.brand_list && data?.brand_list} />
    </main>
  );
};

IndexPage.layout = AppLayout;

export default IndexPage;

export const getServerSideProps: GetServerSideProps = async () => {
  const [res] = await Promise.all([fetch(`${API_BASE_URL}/home-data/`)]);

  const data: HomeApiProps = await res.json();

  return { props: { data } };
};
