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
// import { storeCategoryList } from "@redux/reducers/categoryReducer";
import { useEffect } from "react";
import {
  getselectedPopularProduct,
  setCompares,
  setHomeInfo,
  storePopularProducts,
} from "@redux/reducers/homeReducer";
import { useAppSelector } from "@redux/hooks";
import Box from "@component/Box";
import HomeSlider from "@sections/home-page/HomeSlider";
import HomeSliderMobile from "@sections/home-page/HomeSliderMobile";
import HomeSliderBottomSection from "@sections/home-page/HomeSliderBottomSection";
import CategoriesSection from "@sections/home-page/CategoriesSection";
import OfferBanner from "@sections/home-page/offerBanner";
import MoreProducts from "@sections/home-page/moreProducts";
import OfferProducts from "@sections/home-page/offerProducts";
import SelectedProducts from "@sections/home-page/selectedProducts";
import AllProducts from "@sections/home-page/allProducts";
import AllSingleProducts from "@sections/home-page/allSingleProducts";
import FeatureBrands from "@sections/home-page/FeatureBrands";
import PopularProducts from "@sections/home-page/popularProducts";
import NavbarLayout from "@component/layout/NavbarLayout";

const IndexPage = ({
  data,
}: // dataComPro,
InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();

  const selectedId1 = useAppSelector(getselectedPopularProduct);
  // const popular_productData = useAppSelector((state)=>state.homeData.popularProducts)

  const callApis = async () => {
    try {
      const [resCate, resCompare] = await Promise.all([
        // fetch(`${API_BASE_URL}/brand-list/1000/`),
        // fetch(`${API_BASE_URL}/store-category-list/`),
        fetch(`${API_BASE_URL}/product-list-for-home-compare/`),
      ]);

      const dataCate: CategoriesProps[] = await resCate.json();
      // const dataBrand: BrandProps[] = await resBrand.json();
      const dataCompare: SingleProductProps[] = await resCompare.json();
      dispatch(setCompares(dataCompare));
      // dispatch(storeCategoryList(dataCate));
      // dispatch(setBrands(dataBrand));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (
      selectedId1 !== 0 &&
      selectedId1 !== undefined &&
      selectedId1 !== null
    ) {
      const fetchPopularProducts = async () => {
        try {
          const res = await fetch(
            `${API_BASE_URL}/product-list-by-category-popular-products/${selectedId1}/category/1/`
          );
          const data = await res.json();
          dispatch(storePopularProducts(data?.results));
        } catch (error) {
          dispatch(storePopularProducts(data?.popular_product));
        }
      };
      fetchPopularProducts();
    } else {
      dispatch(storePopularProducts(data?.popular_product));
    }
  }, [selectedId1]);

  useEffect(() => {
    dispatch(setHomeInfo(data?.single_row_data_serializer));
    callApis();
  }, [data?.single_row_data_serializer]);

  // localStorage.setItem(
  //   "HomeInfo",
  //   JSON.stringify(data?.single_row_data_serializer)
  // );
  // localStorage.setItem("colorOptions", JSON.stringify(dataComPro));
  // const featured_products_length = data?.featured_products?.length;
  // const first_half_featured_products = data?.featured_products?.slice(
  //   0,
  //   featured_products_length / 2
  // );
  // const last_half_featured_products = data?.featured_products?.slice(
  //   featured_products_length / 2,
  //   featured_products_length
  // );
  const popular_productData = useAppSelector(
    (state) => state.homeData.popularProducts
  );

  // Extract the Featured Graphics Card section
  const featuredMonitorSection = data?.home_sections?.find(
      (section) => section.title === "Featured Monitor"
  );
  const featuredCPUSection = data?.home_sections?.find(
      (section) => section.title === "Featured CPU"
  );
  const featuredDealsSection = data?.home_sections?.find(
      (section) => section.title === "Deals Today"
  );
  const featuredBestSellingSection = data?.home_sections?.find(
      (section) => section.title === "Best Selling Products"
  );
  const featuredRamSection = data?.home_sections?.find(
      (section) => section.title === "Featured RAM"
  );
  const featuredGamingPCSection = data?.home_sections?.find(
      (section) => section.title === "Featured Gaming PC"
  );
  const featuredGraphicsSection = data?.home_sections?.find(
      (section) => section.title === "Featured Graphics Card"
  );
  const featuredCuttingEdgeSection = data?.home_sections?.find(
      (section) => section.title === "Exclusive Items"
  );
  const featuredFeaturedAccessoriesSection = data?.home_sections?.find(
      (section) => section.title === "Featured Accessories"
  );
  const featuredNewYearOfferSection = data?.home_sections?.find(
      (section) => section.title === "New Year Offer"
  );
  const featuredSummerOfferSection = data?.home_sections?.find(
      (section) => section.title === "Promotional Campaign"
  );

  return (
    <main>
      <link rel="stylesheet" type="text/css" href="/css/style.css" />

      <Box bg="#F6F9FC">
        {/* HERO CAROUSEL AREA */}
        <HomeSlider carouselData={data?.slider_images} />
        <HomeSliderMobile carouselData={data?.slider_images_mobile} />
        <div style={{ height: "2rem" }} />

        {featuredSummerOfferSection && (
            <AllSingleProducts
                title={featuredSummerOfferSection.title}
                subtitle=""
                products={featuredSummerOfferSection.product_data}
            />
        )}
        <div style={{ height: "2rem" }} />


        {/* featured categories  */}
        {data.offer_product && data.offer_product.length > 0 && (
            <OfferProducts products={data.offer_product} />
        )}
        <div style={{ height: "2rem" }} />
        {/* CATEGORIES AREA */}
        <Box>
          <CategoriesSection data={data?.featured_categories} />
        </Box>
        <div style={{ height: "2rem" }} />



        {/* SELECTED PRODUCTS AREA */}
        {/*<PopularProducts products={popular_productData} />
        <div style={{ height: "2rem" }} />*/}
        {/* SALE OFFER BANNERS AREA */}
        {/* <OfferBanner img="/assets/images/offer-banner1.jpg" /> */}

        <HomeSliderBottomSection
          data={data?.poster_under_carousel_data_serializer}
        />
        <div style={{ height: "2rem" }} />

        {/* MORE PRODUCTS AREA */}
        {/*<MoreProducts products={data.featured_products} />
        <div style={{ height: "2rem" }} />*/}

        {/* New year */}
        {featuredNewYearOfferSection && (
            <AllSingleProducts
                title={featuredNewYearOfferSection.title}
                subtitle=""
                products={featuredNewYearOfferSection.product_data}
            />
        )}
        <div style={{ height: "2rem" }} />

        {/* Featured Monitor */}
        {featuredDealsSection && (
            <section id="deals-today">
              <AllSingleProducts
                  title={featuredDealsSection.title}
                  subtitle=""
                  products={featuredDealsSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {featuredCPUSection && (
            <section id="featured-cpu">
              <AllSingleProducts
                  title={featuredCPUSection.title}
                  subtitle=""
                  products={featuredCPUSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* Featured Graphics Card */}

        {featuredGraphicsSection && (
            <section id="featured-graphics-card">
              <AllSingleProducts
                  title={featuredGraphicsSection.title}
                  subtitle=""
                  products={featuredGraphicsSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* Featured Gaming PC */}
        {featuredGamingPCSection && (
            <section id="featured-gaming-pc">
              <AllSingleProducts
                  title={featuredGamingPCSection.title}
                  subtitle=""
                  products={featuredGamingPCSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* Cutting Edge Items */}
        {featuredCuttingEdgeSection && (
            <section id="exclusive-items">
              <AllSingleProducts
                  title={featuredCuttingEdgeSection.title}
                  subtitle=""
                  products={featuredCuttingEdgeSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* Featured Monitor */}
        {featuredMonitorSection && (
            <section id="featured-monitor">
              <AllSingleProducts
                  title={featuredMonitorSection.title}
                  subtitle=""
                  products={featuredMonitorSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* Featured RAM */}
        {featuredRamSection && (
            <section id="featured-ram">
              <AllSingleProducts
                  title={featuredRamSection.title}
                  subtitle=""
                  products={featuredRamSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* Best Selling */}
        {featuredBestSellingSection && (
            <section id="best-selling-products">
              <AllSingleProducts
                  title={featuredBestSellingSection.title}
                  subtitle=""
                  products={featuredBestSellingSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* SALE OFFER BANNERS AREA */}
        <OfferBanner
          img={data?.poster_under_static_data_serializer[1]?.image}
        />
        <div style={{ height: "2rem" }} />

        {/* Best Selling */}
        {featuredFeaturedAccessoriesSection && (
            <section id="featured-accessories">
              <AllSingleProducts
                  title={featuredFeaturedAccessoriesSection.title}
                  subtitle=""
                  products={featuredFeaturedAccessoriesSection.product_data}
              />
            </section>
        )}
        <div style={{ height: "2rem" }} />

        {/* SELECTED PRODUCTS AREA */}
        {/*<SelectedProducts products={data.featured_products} />
        <div style={{ height: "2rem" }} />*/}

        {/* DISCOUNT OFFER BANNER AREA */}
        <OfferBanner
          img={data?.poster_under_static_data_serializer[0]?.image}
        />
        <div style={{ height: "2rem" }} />
        {/* FEATURES BRAND LIST AREA */}
        <FeatureBrands brands={data?.brand_list && (data?.brand_list as any)} />
        <div style={{ height: "1rem" }} />
      </Box>
    </main>
  );
};

IndexPage.layout = NavbarLayout;

export default IndexPage;

export const getServerSideProps: GetServerSideProps = async () => {
  const [res] = await Promise.all([fetch(`${API_BASE_URL}/home-data/`)]);

  const data: HomeApiProps = await res.json();

  return { props: { data } };
};
