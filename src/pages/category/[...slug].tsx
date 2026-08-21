import React from "react";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Head from "next/head";
import { useRouter } from "next/router";

import Box from "@component/Box";
import Card from "@component/Card";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import NavbarLayout from "@component/layout/NavbarLayout";
import Pagination from "@component/pagination/Pagination";
import ProductCard19 from "@component/product-cards/ProductCard19";
import { H1, Paragraph, SemiSpan } from "@component/Typography";

import { API_BASE_URL } from "../api/hello";

const CATEGORY_ID_MAP: Record<string, number> = {
  // Computers (42)
  "computers": 42,

  // Computer Components (43)
  "processor-cpu": 45,
  "motherboards": 46,
  "memory-ram": 49,
  "storage": 50,
  "graphics-cards": 51,
  "power-supply": 52,
  "fans-coolers": 53,
  "case": 54,
  "video-capture-cards": 55,
  "sound-cards": 56,
  "optical-drive": 57,

  // Desktop - Laptops - AIO (44)
  "home-office-pc": 58,
  "brand-pc": 59,
  "custom-gaming-pc": 60,
  "gaming-laptops": 61,
  "popular-laptop": 62,
  "laptop-by-brand": 63,
  "laptop-by-screen-size": 64, // empty
  "all-in-one": 65,
  "barebone": 66,

  // Servers - Workstation - NAS (47)
  "tower-server": 67,
  "rack-server": 68,
  "workstation": 69,
  "server-cpu": 70,
  "server-ram": 71,
  "server-storage": 72,
  "server-accessories": 73,
  "windows-server": 74,
  "synology-nas": 75,
  "qnap-nas": 76,
  "asus-nas": 77, // empty

  // PC & Laptop Accessories (48)
  "keyboard-mouse": 78,
  "webcam": 79,
  "speakers": 80,
  "headphone": 81,
  "microphone": 82,
  "usb-hub": 83,
  "power-extension": 84,
  "adapter": 85,
  "card-reader": 86,
  "cable": 87,
  "game-controller": 88,
  "laptop-battery": 91,
  "laptop-chargers": 92,
  "laptop-bags": 93,

  // Office & Supply (94)
  "office": 94,

  // Printers & Scanners (95)
  "laserjet-printers": 98,
  "inkjet-printers": 99,
  "dotmatrix-printers": 100,
  "mobile-printers": 101,
  "id-card-printer": 102, // empty
  "label-printers": 103, //empty
  "plotters": 104, //empty
  "3d-printers": 105, //empty

  // Ink & Toner (96)
  "toners": 108, //empty
  "ink-cartridges": 109, //empty
  "printer-ribbon": 110, //empty
  "3d-filament": 106, //empty
  "papers": 107, //empty

  // Office Stationery (97)
  "point-of-sale": 111, //empty
  "electronics": 112,
  "interactive-display": 114, //empty
  "digital-signage": 115, //empty
  "furniture": 113, //empty
  "var": 89, //empty

  // Networking (116)
  "networking": 116,

  // Mesh & Mobile WiFi (117)
  "5g-mobile-router": 121,
  "4g-router": 122,
  "portable-travel-router": 123,
  "easy-mesh-routers": 124,

  // Router & Access Point (118)
  "wifi-7": 125,
  "wifi-6": 126,
  "wifi-5": 127, //empty
  "gaming-router": 129,
  "easy-router": 128,

  // Modem - Gateway & Accessories (119)
  "vdsl-modem-router": 130, //empty
  "adsl-modem-router": 131, //empty
  "4g-5g-modem-router": 132,
  "usb-c-hub": 133,
  "usb-a-hub": 134,
  "wireless-usb-adapter": 136,
  "bluetooth-usb-adapter": 137, //empty
  "pcie-adapter": 138, //empty
  "smart-plug": 139, //empty

  // Switches (120)
  "soho-switches": 142, //empty
  "unmanaged-poe-switches": 143,//empty
  "managed-poe-switches": 145, //empty
  "smart-managed-poe-switches": 146, //empty

  // Mobile & Mini Devices (147)
  "mobile": 147,

  // Phones (148)
  "iphone": 153, //empty
  "samsung-phones": 154, //empty
  "huawei-phones": 155, //empty
  "google-phones": 156, //empty
  "xiaomi-phones": 157, //empty
  "microsoft-phones": 162, //empty

  // Mini Devices (149)
  "ipad": 158, //empty
  "samsung-tablets": 159, //empty
  "lenovo-tablets": 160, //empty
  "xiaomi-tablets": 161, //empty

  // Smart Watches (151)
  "apple-watch": 163, //empty
  "samsung-watch": 164, //empty
  "huawei-watch": 165, //empty
  "xiaomi-watch": 166, //empty
 
  // Accessories (152)
  "headset": 167, //empty
  "powerbank": 168, //empty
  "covers-cases": 169, //empty
  "chargers-cable": 170, //empty
  "sound-bar": 171, //empty

  // Techware & Home (172)
  "techware": 172, // all are empty

  // TV & Projectors (173)
  "television": 177,
  "projectors": 179,
  "projector-screen": 180,
  "projector-accessories": 181,
  "tv-accessories": 182,
  "streaming-media-players": 178,

  // GameGear (174)
  "playstation-5": 186,
  "playstation-4": 187,
  "xbox": 188,
  "nintendo-switch": 192,
  "gaming-consoles": 191,
  "playstation-games": 189,
  "gaming-chair": 194,
  "gaming-table": 195,
  "virtual-reality": 193,
  "simulators": 185,
  "joy-sticks": 90,

  // SmartCam & Accessories (175)
  "cameras": 196,
  "photo-video-accessories": 197,
  "camera-lens": 200,
  "camera-accessories": 201,
  "drones": 199,
  "stabilizers": 198,

  // Security & Smart Home (176)
  "security-cameras": 176,
  "portable-audio-video": 202,
  "pro-audio": 203,
  "bluetooth-music-receiver": 135,
  "smart-home": 183,
  "home-audio": 184,

  // New Releases (204)
  "new-release": 204,
  "special-discount": 206,

  // Not present in navbarNavigations but exist in your id list —
  // add real slugs for these when you create nav entries for them
  // "monitor": 208,
  // "artificial-intelligence": 209,
  // "ai-workstations": 210,
};


const resolveCategoryId = (segments: string[]) => {
  const lastSegment = segments[segments.length - 1] || "";
  const normalized = lastSegment.toLowerCase().trim();
  const directMatch = CATEGORY_ID_MAP[normalized];

  if (directMatch) return directMatch;

  const fallbackId = Number(normalized.replace(/[^0-9]/g, ""));
  return Number.isFinite(fallbackId) && fallbackId > 0 ? fallbackId : null;
};

const CategoryProductsPage = ({
  categoryDetails,
  productList,
  count,
  categoryId,
  pathSegments,
  page,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const pageTitle = categoryDetails?.title || pathSegments.join(" / ") || "Category";
  const currentPage = Number(page || 1);
  const pageSize = 20;
  const totalPages = Math.max(1, Math.ceil((count || 0) / pageSize));
  const slugValue = pathSegments.length ? pathSegments.join("/") : "category";

  const handlePageChange = (nextPage: number) => {
    const basePath = pathSegments.length ? `/category/${pathSegments.join("/")}` : "/category";

    router.push({
      pathname: basePath,
      query: nextPage > 1 ? { page: String(nextPage) } : {},
    });
  };

  return (
    <Box p="1.25rem" pt="2rem">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={`Browse products in ${pageTitle}`} />
      </Head>

      <Card p="1.5rem" mb="1.5rem">
        <H1 fontSize={24} fontWeight={600}>
          {pageTitle}
        </H1>
     
      </Card>

      {productList?.length ? (
        <>
          <Grid container spacing={6}>
            {productList.map((item: any, index: number) => (
              <Grid item lg={3} md={4} sm={6} xs={12} key={item?.id || index}>
                <ProductCard19 {...item} />
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <FlexBox
              flexWrap="wrap"
              justifyContent="space-between"
              alignItems="center"
              mt="32px"
            >
              <SemiSpan>
                Showing {productList?.length} of {count} Products
              </SemiSpan>
              <Pagination
                pageCount={totalPages}
                categoriesData={{ next: currentPage < totalPages, previous: currentPage > 1 }}
                slug={slugValue}
                id={categoryId}
                page3={currentPage}
                onChange={handlePageChange}
                disableUrlChange={true}
              />
            </FlexBox>
          )}
        </>
      ) : (
        <Card p="2rem" textAlign="center">
          <Paragraph>No products found for this category yet.</Paragraph>
        </Card>
      )}
    </Box>
  );
};

CategoryProductsPage.layout = NavbarLayout;

export default CategoryProductsPage;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const rawSlug = context.params?.slug;
  const pathSegments = Array.isArray(rawSlug)
    ? rawSlug.filter(Boolean)
    : rawSlug
      ? [rawSlug]
      : [];

  const rawPage = context.query.page;
  const parsedPage = Array.isArray(rawPage) ? Number(rawPage[0]) : Number(rawPage);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const categoryId = resolveCategoryId(pathSegments);

  if (!categoryId) {
    return {
      notFound: true,
    };
  }

  try {
    const res = await fetch(`${API_BASE_URL}/category-products/${categoryId}/?page=${page}`);
    if (!res.ok) {
      throw new Error(`Category API error: ${res.status}`);
    }

    const payload = await res.json();
    const categoryDetails = payload?.results?.data?.details || null;
    const productList = payload?.results?.data?.product_list || [];
    const count = payload?.count || productList.length || 0;

    return {
      props: {
        categoryId,
        pathSegments,
        categoryDetails,
        productList,
        count,
        page,
      },
    };
  } catch (error) {
    return {
      props: {
        categoryId,
        pathSegments,
        categoryDetails: null,
        productList: [],
        count: 0,
        page,
      },
    };
  }
};



