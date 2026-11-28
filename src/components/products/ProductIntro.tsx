// "use client";

import Image from "@component/Image";

// import Script from "next/script";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
// import Avatar from "../avatar/Avatar";
import Box from "../Box";
import Button from "../buttons/Button";
import FlexBox from "../FlexBox";
import Grid from "../grid/Grid";
import Icon from "../icon/Icon";
import Rating from "../rating/Rating";
import Typography, { H1, H2, SemiSpan, Small } from "../Typography";
import Divider from "@component/Divider";
import { Chip } from "../Chip";
// import Select from "@component/Select";
// import TextArea from "@component/textarea/TextArea";
// import Card from "@component/Card";
// import TextField from "@component/text-field/TextField";
import ProductModal from "./productModal/ProductModal";
import dynamic from "next/dynamic";
// Only rendered when the image modal is opened, so load it on demand. It pulls
// in the carousel library and @emotion/styled.
const ModalCarousel = dynamic(
  () => import("@component/products/productModal/ModalCarousel"),
  { ssr: false }
);
// Enquiry form: only downloaded when the user hovers/clicks an enquiry button.
const loadEnquiryDialog = () => import("@component/products/EnquiryDialog");
const EnquiryDialog = dynamic(loadEnquiryDialog, { ssr: false });
// import ProductVariantsFilter from "./ProductVariantsFilter";
import Styled from "styled-components";
// import { useAppSelector } from "@redux/hooks";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { SingleProductProps } from "@redux/types/apiProps";
import { addToCompare, addToWishlist } from "@redux/reducers/productReducer";
import { APP_URL } from "pages/api/hello";
import { generateEventId, pushToDataLayer } from "lib/gtm";
import { FaWhatsapp } from "react-icons/fa";
import { isKeyFeaturesGroup } from "./ProductSpecification";
import {
  FiChevronsDown,
  FiChevronsUp,
  FiDownload,
  FiLink,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import VariantImage from "@component/VariantImage";
import ProductAvatar from "@component/avatar/ProductAvatar";
// import Spinner from "@component/Spinner";
export interface ProductIntroProps {
  imgUrl?: string[];
  title: string;
  price: number;
  id?: string | number;
}

const ProductIntro: React.FC<SingleProductProps & {
  children?: React.ReactNode;
  meta_description?: string;
  attributes?: any[];
  product_category_breadcrumb?: { id: number; level: number; title: string }[];
}> = ({ children, ...product }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showAllAttributes, setShowAllAttributes] = useState(false);
  const KEY_FEATURES_LIMIT = 9;
  const keyFeatures = (product?.product_specification || [])
    .filter((spec) => isKeyFeaturesGroup(spec?.title_name))
    .flatMap((spec) => spec?.specification_values || []);
// const tabbyInitialized = useRef(false);
// const initTabbyPromo = () => {
//   if (
//     typeof window === "undefined" ||
//     !(window as any).TabbyPromo ||
//     tabbyInitialized.current
//   ) {
//     return;
//   }

//   new (window as any).TabbyPromo({
//     selector: "#TabbyPromo",
//     currency: "AED",
//     price: Number(real_price).toFixed(2),
//     lang: "en",
//     source: "product",
//     shouldInheritBg: false,
//     publicKey: "YOUR_PUBLIC_KEY",
//     merchantCode: "YOUR_MERCHANT_CODE",
//   });

//   tabbyInitialized.current = true;
// };

  const router = useRouter();
  const real_price =
    (product?.offer_discount_price &&
      product?.offer_discount_price_type === "percentage") ||
    (product?.offer_discount_price &&
      product?.offer_discount_price_type === "PERCENTAGE") ||
    (product?.offer_discount_price &&
      product?.offer_discount_price_type === "%")
      ? (
          product.price -
          (product.price * product.offer_discount_price) / 100
        ).toFixed(2)
      : product?.offer_discount_price &&
        product?.offer_discount_price_type === "flat"
      ? product?.price - product?.offer_discount_price
      : product.price?.toFixed(2);

  const routerId = router.query.id as string;
  const warranty_real_price = Number(real_price);

  const [amount, setAmount] = useState<number>(1);

  const handleImageClick = (ind) => () => {
    setSelectedImage(ind);
  };

  const handleImageNavigation = (direction: "prev" | "next") => {
    const totalImages = product?.product_images?.length || 0;

    if (!totalImages) return;

    setSelectedImage((prev) => {
      if (direction === "prev") {
        return prev === 0 ? totalImages - 1 : prev - 1;
      }

      return prev === totalImages - 1 ? 0 : prev + 1;
    });
  };

  const dispatch = useDispatch();

  const handleCartAmountChange = (amount: number) => {
    try {
      const eventId = generateEventId();
      const itemPrice = Number(real_price);
      const itemId = product.id || routerId;

      pushToDataLayer({
        event: "add_to_cart",
        event_id: eventId,
        ecommerce: {
          currency: "AED",
          value: itemPrice * amount,
          items: [
            {
              item_id: product?.sku || product?.id,
              item_name: product?.title || "",
              item_brand: product?.brand?.title || "Blumenit",
              price: itemPrice,
              quantity: amount,
            },
          ],
        },
      });

      const cartAction = changeCartAmount({
          qty: amount,
          name: product.title,
          price: real_price,
          item_brand: product?.brand?.title || "Blumenit",
          real_price: product?.offer_discount_id ? product?.price : null,
          vat: product?.vat && product?.vat,
          imgUrl: product.product_images[0].file,
          id: product.id || routerId,
          total_quantity: product.quantity,
          product_warranty: null,
          warranty_real_price: warranty_real_price,
          offer_product: product?.offer_discount_id
            ? product?.offer_discount_id
            : null,
        });
      dispatch({ ...cartAction, meta: { analyticsTracked: true } });
      toast(`Added to cart`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } catch (e) {
      console.log(e);
    }
  };

  const handleBuyNow = () => {
    handleCartAmountChange(amount);
    router.push("/cart");
  };

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const closeEnquiry = React.useCallback(() => setEnquiryOpen(false), []);
  // Enquiry products open the enquiry form.
  const handleCallForEnquiry = () => {
    setEnquiryOpen(true);
  };

  const handleWishList = (amount: number) => {
    dispatch(
      addToWishlist({
        name: product.title,
        qty: amount,
        price: product.price,
        imgUrl: product.product_images[0].file,
        id: product.id,
        slug: product.slug,
        total_quantity: product?.quantity && product?.quantity,
        discount_type: product?.offer_discount_price_type
          ? product?.offer_discount_price_type
          : null,
        discount_amount: product?.offer_discount_price
          ? product?.offer_discount_price
          : null,
        offer_product: product?.offer_discount_id
          ? product?.offer_discount_id
          : null,
        is_new: product?.is_new && product?.is_new,
      })
    );
    toast(`Added to wishlist`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const handleCompare = () => {
    dispatch(addToCompare(product?.id));
    toast(`Added to compare`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };
  const shareUrl = `${APP_URL}/${router.query.slug}`;

  const copyProductLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast("Product link copied", { position: "top-right", autoClose: 2000 });
    } catch {
      window.prompt("Copy product link", shareUrl);
    }
  };

  const downloadProductImage = () => {
    const imageUrl = product?.product_images?.[selectedImage]?.file;
    if (!imageUrl) return;

    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${product.slug || "product"}-image`;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.click();
  };

    const stockStatus = product?.availibility_upcoming_status
        ? "UPCOMING"
        : product?.availibility_pre_order_status
            ? "Pre Order"
            : product?.quantity > 0
                ? "IN STOCK"
                : "OUT OF STOCK";

    const stockClass =
        stockStatus === "IN STOCK" ? "in-stock" :
            stockStatus === "OUT OF STOCK" ? "out-of-stock" :
                "";


    const isOutOfStock =
        product?.availibility_upcoming_status ||
        product?.quantity === null ||
        product?.quantity === 0;

  // Enquiry products show no price/cart: only the enquiry button.
  const hidePrice = !!product?.enquiry;

    useEffect(() => {
    setAmount(1);
  }, [routerId]);

  return (
    <>
    {/* <Script
  src="https://checkout.tabby.ai/tabby-promo.js"
  strategy="afterInteractive"
  onLoad={initTabbyPromo}
/> */}

      {product.id ? (
        <>
        {product?.product_category_breadcrumb?.length > 0 && (
          <ProductBreadcrumbBar aria-label="Breadcrumb">
            <Link href="/">
              <a>Home</a>
            </Link>
            { [...product.product_category_breadcrumb]
              .sort((first, second) => first.level - second.level)
              .map((breadcrumb) => (
                <React.Fragment key={breadcrumb.id}>
                  <span className="separator">&gt;</span>
                  <span className="current-crumb">{breadcrumb.title}</span>
                </React.Fragment>
              ))}
          </ProductBreadcrumbBar>
        )}
        <ProductIntroShell>
          <ProductDetailLayout>
            <GalleryColumn>
              <StickyGallery>
                <ProductModal
                  handle={
                    <FlexBox justifyContent="center" mb="50px">
                      <div style={{ position: "relative", width: "100%" }}>
<Box
  position="relative"
  width="100%"
  height="clamp(260px, 30vw, 420px)"
>
 {product?.product_images?.[selectedImage]?.file && (
 <VariantImage
  src={product.product_images[selectedImage].file}
  variantSizes={[400, 800, 1200]}
  defaultSize={800}
  alt={product.title}
  highPriority
  sizes="(max-width: 900px) calc(100vw - 28px), (max-width: 1360px) 32vw, 440px"
  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
 />
 )}
</Box>
                        {product?.product_images?.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                handleImageNavigation("prev");
                              }}
                              aria-label="Previous image"
                              style={{
                                position: "absolute",
                                left: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(255, 255, 255, 0.9)",
                                border: "none",
                                borderRadius: "999px",
                                width: "34px",
                                height: "34px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                                zIndex: 1,
                              }}
                            >
                              <Icon size="16px">chevron-left</Icon>
                            </button>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                handleImageNavigation("next");
                              }}
                              aria-label="Next image"
                              style={{
                                position: "absolute",
                                right: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(255, 255, 255, 0.9)",
                                border: "none",
                                borderRadius: "999px",
                                width: "34px",
                                height: "34px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                                zIndex: 1,
                              }}
                            >
                              <Icon size="16px">chevron-right</Icon>
                            </button>
                          </>
                        )}
                      </div>
                    </FlexBox>
                  }
                >
                  <Box>
                    <ModalCarousel {...product} />
                  </Box>
                </ProductModal>

                <FlexBox overflow="auto">
                  {product.product_images.map((url, ind) => (
                    <Box
                      size={58}
                      minWidth={58}
                      bg="white"
                      borderRadius="10px"
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      cursor="pointer"
                      border="1px solid"
                      key={ind}
                      ml={ind === 0 && "auto"}
                      mr={
                        ind === product.product_images.length - 1
                          ? "auto"
                          : "10px"
                      }
                      borderColor={
                        selectedImage === ind ? "primary.main" : "gray.400"
                      }
                      onClick={handleImageClick(ind)}
                    >
<ProductAvatar
  src={url.file}
  borderRadius="8px"
  size={32}
  // The first thumbnails are visible on load; lazy-loading them delays
  // their paint (and Speed Index) until after layout.
  loading={ind < 5 ? "eager" : "lazy"}
/>                    </Box>
                  ))}
                </FlexBox>
                <MiniPurchaseCard>
                  <MiniProductName>{product.title}</MiniProductName>
                  {!hidePrice && (
                    <>
                    <MiniPrice>AED {Number(warranty_real_price).toLocaleString("en-AE", { minimumFractionDigits: 2 })}</MiniPrice>
                  <MiniPurchaseActions>
                    <QuantityControl aria-label="Product quantity">
                      <button type="button" onClick={() => setAmount((quantity) => Math.max(1, quantity - 1))} aria-label="Decrease quantity">-</button>
                      <input
                        aria-label="Quantity"
                        type="number"
                        min={1}
                        max={product.quantity || undefined}
                        value={amount}
                        onChange={(event) => {
                          const requestedAmount = Math.max(1, Number(event.target.value) || 1);
                          setAmount(product.quantity ? Math.min(requestedAmount, product.quantity) : requestedAmount);
                        }}
                      />
                      <button type="button" onClick={() => setAmount((quantity) => Math.min(Number(product.quantity) || quantity + 1, quantity + 1))} aria-label="Increase quantity">+</button>
                    </QuantityControl>
                    <MiniCartButton
                      type="button"
                      onClick={() => handleCartAmountChange(amount)}
                      disabled={hidePrice || isOutOfStock || amount > Number(product.quantity)}
                      aria-label="Add to cart"
                    >
      <Icon variant="small" mr=".5rem">cartLogo</Icon>
                    </MiniCartButton>
                    <MiniBuyButton
                      type="button"
                      onClick={handleBuyNow}
                      disabled={hidePrice || isOutOfStock || amount > Number(product.quantity)}
                    >
                       Buy Now
                    </MiniBuyButton>
                  </MiniPurchaseActions>
                    </>
                  )}
                </MiniPurchaseCard>
              </StickyGallery>
            </GalleryColumn>

            <ProductDetailsColumn>
              <ProductTopRow>
            <ProductInfoColumn>
              <Divider bg="gray.300" mb="0.5rem" />
              <H1 width="100%" mb="0.5rem" fontSize="20px" lineHeight="1.3">
                {product?.title}
              </H1>
              {product?.meta_description && (
                <ProductMetaDescription>{product.meta_description}</ProductMetaDescription>
              )}
              <FlexBox justifyContent="space-between">
                <Typography fontSize="14px" mt="0.5rem">
                  <Customspan>Brand:</Customspan> {product?.brand?.title}
                </Typography>
                <Typography fontSize="14px" mt="0.5rem">
                  <Customspan>SKU:</Customspan> {product?.sku}
                </Typography>
                <FlexBox justifyContent="flex-end">
                    <CustomButton className={stockClass}>
                        <Small>{stockStatus}</Small>
                    </CustomButton>
                    {product?.offer_discount_price > 0 && (
                    <OfferButton>
                      <Small>OFFER</Small>
                    </OfferButton>
                  )}
                </FlexBox>
              </FlexBox>
              <Divider bg="gray.300" mb="0.5rem" />
              {/* <H6 mb="0.1rem" fontSize="20px">
                Key Features
              </H6> */}
              {keyFeatures.length > 0 && (
                <ul style={{ margin: 0, padding: 0 }}>
                  {keyFeatures
                    .slice(0, showAllAttributes ? keyFeatures.length : KEY_FEATURES_LIMIT)
                    .map((kf, i) => (
                      <Typography as="li" fontSize="14px" mt="0.4rem" key={kf.id ?? i}>
                        <Customspan>{kf.key}:</Customspan> {kf?.value}
                      </Typography>
                    ))}
                </ul>
              )}
              {keyFeatures.length > KEY_FEATURES_LIMIT && (
                <Button
                  onClick={() => setShowAllAttributes(!showAllAttributes)}
                  aria-label={showAllAttributes ? "Show fewer key features" : "Show all key features"}
                  aria-expanded={showAllAttributes}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#007bff",
                    cursor: "pointer",
                    padding: "8px 0",
                    fontSize: "14px",
                    textDecoration: "underline",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {showAllAttributes ? <FiChevronsUp size={28} /> : <FiChevronsDown size={28} />}
                </Button>
              )}

                      <ProductActionRow aria-label="Product actions">
                <ShareIconButton type="button" onClick={copyProductLink} title="Copy product link" aria-label="Copy product link">
                  <FiLink />
                </ShareIconButton>
                <ShareIconButton type="button" onClick={downloadProductImage} title="Download product image" aria-label="Download product image" style={{ background: "#e9590f" }}>
                  <FiDownload />
                </ShareIconButton>
                <ShareIconLink href={`mailto:?subject=${encodeURIComponent(product.title)}&body=${encodeURIComponent(shareUrl)}`} title="Email product" aria-label="Email product" style={{ background: "#0f3460" }}>
                  <Icon size="16px">mail</Icon>
                </ShareIconLink>
                <ShareIconLink href={`https://wa.me/?text=${encodeURIComponent(`${product.title} ${shareUrl}`)}`} target="_blank" rel="noreferrer" title="Share on WhatsApp" aria-label="Share on WhatsApp" style={{ background: "#25d366" }}>
<FaWhatsapp/>
                </ShareIconLink>
         
              </ProductActionRow>
              <br/>

              <Divider bg="gray.300" mb="0.5rem" />
              
              {/* Product Variants Filter */}
              {/* {product?.product_variants && product?.product_variants?.length > 0 && (
                <ProductVariantsFilter
                  product_variants={product.product_variants}
                  currentVariantId={product.id}
                  productSlug={product.slug}
                />
              )} */}

      

              <Grid style={{ marginTop: "10px" }} container spacing={6}>
                <Grid item md={12} xs={12} alignItems="center">
                  {!hidePrice && (
                    <H2
                      fontSize="18px"
                      color="customColors.baseFont"
                      lineHeight="1"
                    >
                      AED: {Number(real_price).toFixed(2)}
                    </H2>
                  )}

                  {!hidePrice && <FlexBox
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    {!!product?.price ? (
                      <SemiSpan mt={3} fontSize={14} fontWeight={600}>
                        {real_price === product?.price?.toFixed(2) ? (
                          // <p> &nbsp; </p>
                          <></>
                        ) : (
                          <del>AED {product?.price?.toFixed(2)}</del>
                        )}
                      </SemiSpan>
                    ) : (
                      <SemiSpan fontWeight={600}>
                        {/* <p> &nbsp; </p> */}
                        <></>
                      </SemiSpan>
                    )}
                  </FlexBox>}

                  <CommerceActionRow>
                    {hidePrice ? (
                      <ActionButton
                        variant="contained"
                        size="small"
                        color="primary"
                        backgroundColor="#0f3460"
                        onClick={handleCallForEnquiry}
                        onMouseEnter={loadEnquiryDialog}
                        onFocus={loadEnquiryDialog}
                      >
                        Enquiry Now
                      </ActionButton>
                    ) : (
                    <PurchaseControls>
                      <QuantityControl aria-label="Product quantity">
                        <button
                          type="button"
                          onClick={() => setAmount((quantity) => Math.max(1, quantity - 1))}
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <input
                          aria-label="Quantity"
                          type="number"
                          min={1}
                          max={product.quantity || undefined}
                          value={amount}
                          onChange={(event) => {
                            const requestedAmount = Math.max(1, Number(event.target.value) || 1);
                            setAmount(product.quantity ? Math.min(requestedAmount, product.quantity) : requestedAmount);
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setAmount((quantity) => Math.min(Number(product.quantity) || quantity + 1, quantity + 1))}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </QuantityControl>
                       <ActionButton
      variant="contained"
      size="small"
      color="primary"
      backgroundColor="#1e99f8"
      onClick={() => handleCartAmountChange(amount)}
      disabled={hidePrice || isOutOfStock || amount < 1 || amount > Number(product.quantity)}
    >
      <Icon variant="small" mr=".5rem">cartLogo</Icon>
      Add to Cart
    </ActionButton>

    <ActionButton
      variant="contained"
      size="small"
      color="primary"
      backgroundColor="#0f3460"
      onClick={handleBuyNow}
      disabled={hidePrice || isOutOfStock || amount < 1 || amount > Number(product.quantity)}
    >
      {/* <Icon variant="small" mr=".5rem">cartLogo</Icon> */}
      Buy Now
    </ActionButton>
  </PurchaseControls>
                    )}

  {enquiryOpen && (
    <EnquiryDialog
      productId={product.id}
      productTitle={product.title}
      onClose={closeEnquiry}
    />
  )}

  {!hidePrice && <IconActionButton
    variant="contained"
    size="small"
    backgroundColor="#e3e9ef"
    onClick={() => handleWishList(1)}
    title="Add to wishlist"
    aria-label="Add to wishlist"
  >
    <Icon size="22px" color="primary">wish</Icon>
  </IconActionButton>}

  {!hidePrice && <IconActionButton
    variant="contained"
    size="small"
    backgroundColor="#e3e9ef"
    onClick={handleCompare}
    title="Add to compare"
    aria-label="Add to compare"
  >
    <Icon size="22px" color="primary">compare</Icon>
  </IconActionButton>}
                  </CommerceActionRow>

                  <FlexBox justifyContent="space-between">
                    <Typography>
                      <FlexBox mb="0.5rem">
                        {product?.in_house_product && (
                          <Chip
                            bg="customColors.baseFont"
                            color="primary.text"
                            fontSize="12px"
                            p="5px 10px"
                            // ml="0.5rem"
                          >
                            In House Product
                          </Chip>
                        )}
                      </FlexBox>
                      <FlexBox mb="0.5rem">
                        <Chip
                          bg="customColors.pest"
                          color="primary.text"
                          fontSize="12px"
                          p="4px"
                        >
                          Fulfilled by Blumenit
                        </Chip>
                      </FlexBox>

                      <FlexBox mb="0.5rem">
                        {product?.offer_discount_price ? (
                          <Chip
                            bg="customColors.green"
                            color="primary.text"
                            fontSize="10px"
                            p="5px 10px"
                            mr="0.5rem"
                          >
                            {product.offer_discount_price_type === "flat" &&
                              product.offer_discount_price_type}{" "}
                            {product?.offer_discount_price}{" "}
                            {product.offer_discount_price_type !== "flat" &&
                              product.offer_discount_price_type}{" "}
                            OFF
                          </Chip>
                        ) : null}
                        {/* <Chip
                      bg="customColors.blue"
                      color="primary.text"
                      fontSize="10px"
                      p="5px 4px"
                    >
                      BEST SELLER
                    </Chip> */}
                      </FlexBox>
                    </Typography>

                  </FlexBox>

                  <FlexBox mt={3} mb="0.5rem">
                    <Box>
                      <Rating
                        color="warn"
                        value={product?.avg_rating ? product?.avg_rating : 0}
                        outof={5}
                      />
                    </Box>
                  </FlexBox>
                  <FlexBox mb="0.5rem">
                    <Typography fontSize="12px" mb="0.5rem">
                      {product.product_reviews?.length} Review
                      {product.product_reviews?.length > 1 && "s"}
                    </Typography>
                  </FlexBox>

                </Grid>

              </Grid>

              {/* <FlexBox alignItems="center" mb="36px">
            <Button
              p="9px"
              variant="outlined"
              size="small"
              // color="customColors.green"
              onClick={() => handleCartAmountChange(cartItem.qty - 1)}
              disabled={cartItem?.qty < 1}
            >
              <Icon variant="small">minus</Icon>
            </Button>
            <H3 fontWeight="600" mx="20px">
              {cartItem?.qty.toString().padStart(2, "0")}
            </H3>
            <Button
              p="9px"
              variant="outlined"
              size="small"
              // color="customColors.green"
              onClick={() => handleCartAmountChange(cartItem.qty + 1)}
            >
              <Icon variant="small">plus</Icon>
            </Button>
          </FlexBox> */}
              {/* 
          <Grid container spacing={6}>
            <Grid item md={6} xs={12} alignItems="center">
              <Card p="10px 10px" mb="0.5rem">
                <H6 fontWeight="400" fontSize="14px" color="customColors.green">
                  Stock Ability
                </H6>
                <Divider bg="gray.300" mb="0.5rem" />
                <FlexBox justifyContent="space-between" alignItems="center">
                  <Typography fontSize="14px" color="text.dark">
                    Showroom Dubai
                  </Typography>
                  <FlexBox
                    alignItems="center"
                    maxWidth="100px"
                    ml="8px"
                    mt="0.25rem"
                  >
                    <TextField
                      defaultValue="30+"
                      type="text"
                      disabled
                      fullwidth
                    />
                  </FlexBox>
                </FlexBox>
                <FlexBox
                  justifyContent="space-between"
                  alignItems="center"
                  mb="0.5rem"
                >
                  <Typography fontSize="14px" color="text.dark">
                    Store
                  </Typography>
                  <FlexBox
                    alignItems="center"
                    maxWidth="100px"
                    ml="8px"
                    mt="0.25rem"
                  >
                    <TextField
                      defaultValue="Many"
                      type="text"
                      disabled
                      fullwidth
                    />
                  </FlexBox>
                </FlexBox>
              </Card>
              <Card p="10px 10px">
                <FlexBox justifyContent="space-between" mb="0.5rem">
                  <H6 fontWeight="600">Deliver To Al Bahrain</H6>
                  <select name="change">
                    <option value="volvo">Change</option>
                    <option value="saab">Saab</option>
                  </select>
                </FlexBox>
                <Divider bg="gray.300" mb="0.5rem" />
                <Typography fontSize="14px" color="text.dark">
                  Free Delivery (inside UAE){" "}
                  <SemiSpan color="customColors.green">10 OCT 2022</SemiSpan> if
                  you order within 18 hours 54 Min.
                </Typography>
              </Card>
            </Grid>
          </Grid> */}
            </ProductInfoColumn>

            <SalesColumn>
              <SalesSpecialist>
                <h2>For any Inquiry<br /> Contact our sales expert</h2>
                <p className="subtitle">Our Sales Expert</p>
                {/* <p className="name">Name: <strong>Anjalina</strong></p> */}
                <a className="contact-row whatsapp" href="https://wa.me/971559398974">
                  <span className="contact-icon"><FaWhatsapp /></span>
                  <span>+971 559 398 974</span>
                </a>
                <a className="contact-row email" href="mailto:connect@blumenit.com">
                  <span className="contact-icon"><FiMail /></span>
                  <span>connect@blumenit.com</span>
                </a>
                <a className="contact-row phone" href="tel:+971559398974">
                  
                  <span className="contact-icon"><FiPhone /></span>
                  <span>+971 559 398 974</span>
                </a>
              </SalesSpecialist>
            </SalesColumn>
              </ProductTopRow>
              <ProductSections>{children}</ProductSections>
            </ProductDetailsColumn>
          </ProductDetailLayout>
        </ProductIntroShell>
        </>
      ) : null}
    </>
  );
};

// ProductIntro.defaultProps = {
//   imgUrl: [
//     "/assets/images/products/headphone.png",
//     "/assets/images/products/hiclipart.com (16).png",
//     "/assets/images/products/hiclipart.com (18).png",
//   ],
//   title: "Mi Note 11 Pro",
//   price: 1100,
// };

const CustomButton = Styled.button`
  border-radius: 05px;
  background-color: ${({ theme }: any) => theme.colors.customColors.green};
  color: ${({ theme }: any) => theme.colors.secondary.text};
  margin: 0.5rem;  
  cursor: text;
  border: none;
  padding-left: 15px;
  padding-right: 15px;
  user-select: text;
  
  &.in-stock {
    background-color: #e0ffe0;
    border: 1px solid green;
    color: green;
  }

  &.out-of-stock {
    background-color: #ffe0e0;
    border: 1px solid red;
    color: red;
  }
`;
const OfferButton = Styled.button`
  border-radius: 05px;
  background-color: ${({ theme }: any) => theme.colors.customColors.lightGreen};
  color: ${({ theme }: any) => theme.colors.secondary.dark};
  margin: 0.5rem;  
  cursor: pointer;
  border: none;
  padding-left: 15px;
  padding-right: 15px;
`;
const Customspan = Styled.span`
  font-weight:bold;
  font-size:16px
`;

const ACTION_HEIGHT = "40px";
const ActionButton = Styled(Button)`
  && {
    height: ${ACTION_HEIGHT};
    min-height: ${ACTION_HEIGHT};
    padding-top: 0;
    padding-bottom: 0;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

const IconActionButton = Styled(ActionButton)`
  && {
    width: ${ACTION_HEIGHT};
    min-width: ${ACTION_HEIGHT};
    padding-left: 0;
    padding-right: 0;
    flex: 0 0 ${ACTION_HEIGHT};
    border-radius: 50%;
  }
`;
const ProductIntroShell = Styled.div`
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 20px 24px 0;

  @media (max-width: 768px) {
    padding: 14px 14px 0;
  }
`;

// Kept on a single line with a fixed line-height so its height never changes.
// With flex-wrap, the swap from the fallback font to Montserrat (wider) made
// the last crumb wrap, growing the bar by ~26px and pushing the whole product
// block down (CLS ~0.17 on mobile). Overflow scrolls sideways instead.
const ProductBreadcrumbBar = Styled.nav`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  padding: 12px 32px 0;
  color: #333;
  font-size: 14px;
  line-height: 18px;
  white-space: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar { display: none; }

  > * { flex-shrink: 0; }

  a {
    color: #007bff;
    text-decoration: none;
  }

  .separator { color: #666; }

  @media (max-width: 768px) {
    padding: 10px 16px 0;
    font-size: 12px;
  }
`;

const ProductDetailLayout = Styled.div`
  display: grid;
  grid-template-columns: minmax(280px, 0.82fr) minmax(0, 1.6fr);
  align-items: stretch;
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
`;

const GalleryColumn = Styled.div`
  min-width: 0;
`;

const ProductDetailsColumn = Styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
`;

const ProductTopRow = Styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 0.4fr);
  align-items: start;
  gap: 22px;

  @media (max-width: 1150px) {
    grid-template-columns: minmax(0, 1fr) minmax(200px, 0.46fr);
    gap: 16px;
  }

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const ProductInfoColumn = Styled.div`
  min-width: 0;
`;

const SalesColumn = Styled.div`
  min-width: 0;
`;

const ProductSections = Styled.div`
  width: 100%;
  margin-top: 24px;
`;

const StickyGallery = Styled.div`
  position: sticky;
  top: 82px;
  align-self: flex-start;

  @media (max-width: 768px) {
    position: static;
  }
`;

const MiniPurchaseCard = Styled.div`
  margin-top: 16px;
  padding: 13px 14px;
  border: 1px solid #d8dde2;
  border-radius: 6px;
  background: #eef0f2;
  box-shadow: 0 2px 8px rgba(16, 40, 60, 0.08);
`;

const MiniProductName = Styled.p`
  margin: 0 0 7px;
  color: #252b31;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
`;

const MiniPrice = Styled.p`
  margin: 0 0 9px;
  color: #17222c;
  font-size: 18px;
  font-weight: 700;
`;

const MiniPurchaseActions = Styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;

  @media (max-width: 420px) {
    gap: 5px;
  }
`;

const QuantityControl = Styled.div`
  display: flex;
  align-items: center;
  height: ${ACTION_HEIGHT};
  border-radius: 6px;
  overflow: hidden;
  background: #fff;

  button {
    width: 34px;
    height: 36px;
    border: 0;
    background: #e9590f;
    color: #fff;
    font-size: 16px;
    cursor: pointer;
  }

  input {
    width: 42px;
    height: 36px;
    border: 0;
    text-align: center;
    font: inherit;
    background: #fff;
    appearance: textfield;
  }

  input::-webkit-inner-spin-button,
  input::-webkit-outer-spin-button {
    margin: 0;
    appearance: none;
  }
`;

const MiniCartButton = Styled.button`
  display: grid;
  place-items: center;
  flex: 0 0 42px;
  height: 40px;
  border: 1px solid #d0d5d9;
  border-radius: 7px;
  background: #fff;
  color: #202a32;
  font-size: 18px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.12);
  cursor: pointer;

  &:disabled { cursor: not-allowed; opacity: 0.55; }
`;

const MiniBuyButton = Styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 112px;
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 7px;
  background: #0f3460;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;

  &:hover:not(:disabled) { background: #0874d5; }
  &:disabled { cursor: not-allowed; opacity: 0.55; }

  @media (max-width: 420px) {
    min-width: 100px;
    padding: 0 9px;
    font-size: 12px;
  }
`;

const ProductMetaDescription = Styled.p`
  margin: 0 0 12px;
  color: #59636d;
  font-size: 12px;
  line-height: 1.5;
`;

const CommerceActionRow = Styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 10px 0 16px;
`;

const PurchaseControls = Styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;

  button:not([aria-label]) {
    min-width: 112px;
  }

  @media (max-width: 480px) {
    width: 100%;
    gap: 8px;

    button:not([aria-label]) {
      min-width: 0;
      flex: 1 1 120px;
    }
  }
`;

const ProductActionRow = Styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 5px;
  width: 100%;
  margin-top: 6px;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar { display: none; }

  @media (max-width: 1100px) {
    justify-content: flex-end;
    max-width: 100%;
  }
`;

const ShareIconButton = Styled.button`
  display: grid;
  place-items: center;
  flex: 0 0 28px;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: #1e99f8;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(20, 70, 110, 0.2);

  &:hover { background: #0874d5; }
`;

const ShareIconLink = Styled.a`
  display: grid;
  place-items: center;
  flex: 0 0 28px;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: #1e99f8;
  color: #fff;
  font-size: 15px;
  text-decoration: none;
  box-shadow: 0 2px 6px rgba(20, 70, 110, 0.2);

  &:hover { background: #0874d5; }
`;

const SalesSpecialist = Styled.aside`
  position: sticky;
  top: 82px;
  padding: 16px;
  border: 2px solid #0f3460;
  border-radius: 18px;
  color: #15232f;

  h2 {
    margin: 0 0 8px;
    font-size: 17px;
    font-weight: 700;
    line-height: 1.25;
  }

  p { margin: 0; }
  .subtitle { margin-bottom: 14px; color: #63707b; font-size: 13px; }
  .name { margin-bottom: 12px; color: #68737c; font-size: 13px; }
  .name strong { color: #147fe5; }

  .contact-row {
    display: flex;
    align-items: center;
    min-height: 42px;
    margin-top: 8px;
    overflow: hidden;
    border-radius: 8px;
    background: #e9edf0;
    color: #16232d;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.65;
    text-decoration: none;
  }

  .contact-icon {
    display: grid;
    place-items: center;
    flex: 0 0 42px;
    align-self: stretch;
    color: #fff;
    font-size: 18px;
  }

  .contact-row > span:last-child { padding: 7px 10px; overflow-wrap: anywhere; }
  .whatsapp .contact-icon { background: #1dcc68; }
  .email .contact-icon { background: #1515e8; }
  .phone .contact-icon { background: #2183e7; }

  @media (max-width: 1024px) {
    position: static;
  }
`;



export default ProductIntro;
