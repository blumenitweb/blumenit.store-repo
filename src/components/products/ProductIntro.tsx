// "use client";

import Image from "@component/Image";

// import Script from "next/script";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState,useRef } from "react";
import Avatar from "../avatar/Avatar";
import Box from "../Box";
import Button from "../buttons/Button";
import FlexBox from "../FlexBox";
import Grid from "../grid/Grid";
import Icon from "../icon/Icon";
import Rating from "../rating/Rating";
import Typography, { H1, H2, H6, SemiSpan, Small } from "../Typography";
import Divider from "@component/Divider";
import { Chip } from "../Chip";
import Radio from "../radio/Radio";
// import Select from "@component/Select";
// import TextArea from "@component/textarea/TextArea";
// import Card from "@component/Card";
// import TextField from "@component/text-field/TextField";
import ProductModal from "./productModal/ProductModal";
import ModalCarousel from "@component/products/productModal/ModalCarousel";
// import ProductVariantsFilter from "./ProductVariantsFilter";
import Styled from "styled-components";
// import { useAppSelector } from "@redux/hooks";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { SingleProductProps } from "@redux/types/apiProps";
import { addToCompare, addToWishlist } from "@redux/reducers/productReducer";
import { APP_URL } from "pages/api/hello";
// import Spinner from "@component/Spinner";
export interface ProductIntroProps {
  imgUrl?: string[];
  title: string;
  price: number;
  id?: string | number;
}

const ProductIntro: React.FC<SingleProductProps> = ({ ...product }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [product_warranty, setProductWarranty] = useState(null);
  const [warranty_value, setWarrantyValue] = useState(0);
  const [warranty_type, setWarrantyType] = useState("");
  const [showAllAttributes, setShowAllAttributes] = useState(false);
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
  const warranty_real_price =
    warranty_value !== 0 && warranty_type === "PERCENTAGE"
      ? Number(real_price) + (Number(real_price) / 100) * warranty_value
      : warranty_value !== 0 && warranty_type === "FLAT"
      ? warranty_value * Number(real_price)
      : Number(real_price);

  const [amount, setAmount] = useState<number>(1);

  const handleImageClick = (ind) => () => {
    setSelectedImage(ind);
  };
  const dispatch = useDispatch();

  const handleCartAmountChange = (amount: number) => {
    try {
      dispatch(
        changeCartAmount({
          qty: amount,
          name: product.title,
          price: real_price,
          real_price: product?.offer_discount_id ? product?.price : null,
          vat: product?.vat && product?.vat,
          imgUrl: product.product_images[0].file,
          id: product.id || routerId,
          total_quantity: product.quantity,
          product_warranty: product_warranty,
          warranty_real_price: warranty_real_price,
          offer_product: product?.offer_discount_id
            ? product?.offer_discount_id
            : null,
        })
      );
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
  const shareUrl = `${APP_URL}/product/${product.id}/?slug=${router.query.slug}`;

  const iconList = [
    {
      iconName: "facebook",
      url: `http://www.facebook.com/sharer.php?u=${shareUrl}`,
    },
    {
      iconName: "whatsapp",
      url: `https://api.whatsapp.com/send?text=${shareUrl}`,
    },
    // {
    //   iconName: "youtube",
    //   url: "https://www.youtube.com/channel/UCsIyD-TSO1wQFz-n2Y4i3Rg",
    // },
    // { iconName: "google", url: "/" },
    // { iconName: "instagram", url: "/" },
  ];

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

  const isSpecialBrand = product?.brand?.id === 381;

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
        <Box overflow="hidden">
          <Grid container justifyContent="center" spacing={12}>
            <Grid item md={6} xs={12} alignItems="center">
              <Box>
                {product?.product_category_breadcrumb && product?.product_category_breadcrumb?.length > 0 && (
                  <FlexBox mb="1rem" alignItems="center">
                    <Link href="/">
                      <a style={{ color: "#007bff", textDecoration: "none", cursor: "pointer" }}>
                        Home
                      </a>
                    </Link>
                    {product?.product_category_breadcrumb
                      ?.sort((a, b) => a.level - b.level)
                      ?.map((breadcrumb, index) => (
                        <span key={breadcrumb.id}>
                          <span style={{ margin: "0 8px", color: "#666" }}>&gt;</span>
                          <span style={{ color: "#333" }}>{breadcrumb.title}</span>
                        </span>
                      ))}
                  </FlexBox>
                )}
                <ProductModal
                  handle={
                    <FlexBox justifyContent="center" mb="50px">
                      <Image
                        width="100%"
                        height={600}
                        src={product?.product_images[selectedImage]?.file}
                        style={{ objectFit: "contain", cursor: "pointer" }}
                        alt={product.title}
                      />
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
                      size={70}
                      minWidth={70}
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
                      <Avatar src={url.file} borderRadius="10px" size={40} />
                    </Box>
                  ))}
                </FlexBox>
              </Box>
            </Grid>

            <Grid item md={6} xs={12} alignItems="center">
              <Divider bg="gray.300" mb="0.5rem" />
              <H1 width="85%" mb="0.5rem" fontSize="20px">
                {product?.title}
              </H1>
              <FlexBox justifyContent="space-between">
                <Typography fontSize="16px" mt="0.5rem">
                  <Customspan>Brand:</Customspan> {product?.brand?.title}
                </Typography>
                <Typography fontSize="16px" mt="0.5rem">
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
              {product?.attributes?.slice(0, showAllAttributes ? product?.attributes?.length : 5).map(
                (at) =>
               
                    <Typography fontSize="16px" mt="0.5rem" key={at.id}>
                      <li>
                        <Customspan>{at.attribute}:</Customspan> {at?.value}
                      </li>
                    </Typography>
                  )
              }
              {product?.attributes?.length > 5 && (
                <Button
                  onClick={() => setShowAllAttributes(!showAllAttributes)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#007bff",
                    cursor: "pointer",
                    padding: "8px 0",
                    fontSize: "14px",
                    textDecoration: "underline",
                  }}
                >
                  {showAllAttributes ? "See Less" : "See More"}
                </Button>
              )}
              <Divider bg="gray.300" mb="0.5rem" />
              
              {/* Product Variants Filter */}
              {/* {product?.product_variants && product?.product_variants?.length > 0 && (
                <ProductVariantsFilter
                  product_variants={product.product_variants}
                  currentVariantId={product.id}
                  productSlug={product.slug}
                />
              )} */}

              {/* {product?.warranty && (
            <Typography fontWeight="600" fontSize="14px" mb="0.5rem">
              Warranty: {product.warranty}
            </Typography>
          )} */}

              {/* <FlexBox>
              <H2
            fontSize="20px"
            color="customColors.baseFont"
             lineHeight="1"
          >
            AED:{" "}
            {warranty_value !== 0 && warranty_type === "PERCENTAGE"
              ? (Number(real_price) + (Number(real_price) / 100) * warranty_value).toFixed(2)
              : warranty_value !== 0 && warranty_type === "FLAT"
                ? (warranty_value * Number(real_price)).toFixed(2)
                : (Number(real_price)).toFixed(2)}
          </H2>
          <img  style={{marginLeft:"7%"}}  width="76px" src={product?.brand?.logo} alt="logo" />

 

          </FlexBox> */}

              <Grid style={{ marginTop: "10px" }} container spacing={6}>
                <Grid item md={7} xs={12} alignItems="center">
                  {isSpecialBrand ? (
                    <H2
                      fontSize="20px"
                      color="customColors.baseFont"
                      lineHeight="1"
                    >
                      Call for Enquiry
                    </H2>
                  ) : (
                    <H2
                      fontSize="20px"
                      color="customColors.baseFont"
                      lineHeight="1"
                    >
                      AED:{" "}
                      {warranty_value !== 0 && warranty_type === "PERCENTAGE"
                        ? (
                            Number(real_price) +
                            (Number(real_price) / 100) * warranty_value
                          ).toFixed(2)
                        : warranty_value !== 0 && warranty_type === "FIX"
                        ? (warranty_value + Number(real_price)).toFixed(2)
                        : Number(real_price).toFixed(2)}
                    </H2>
                  )}

                  <FlexBox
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
                  </FlexBox>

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
                      <FlexBox mb="0.5rem">
                        {product?.vat_type && product?.vat_type ? (
                          <Typography fontSize="12px" mb="0.5rem" mr="1rem">
                            {/* <Customspan>VAT:</Customspan>  VAT: &nbsp;{product?.vat} &nbsp;% */}
                            VAT: &nbsp;{product?.vat} &nbsp;%&nbsp;&nbsp; &nbsp;
                          </Typography>
                        ) : (
                          <Typography fontSize="12px" mb="0.5rem">
                            Inclusive of VAT.
                          </Typography>
                        )}
                      </FlexBox>
                    </Typography>

                    <Typography style={{ marginTop: "-45px" }}>
                      <img width="76px" src={product?.brand?.logo} alt="logo" />

                      <Typography mt={3}>
                        <p
                          style={{
                            cursor: "pointer",
                          }}
                        >
                          <Icon
                            style={{
                              display: "flex",
                              justifyContent: "center",
                            }}
                            className="favorite-icon"
                            variant="medium"
                            onClick={() => handleCompare()}
                          >
                            compare
                          </Icon>
                        </p>

                        <Typography fontSize="10px">Add to Compare</Typography>
                      </Typography>

                      <Typography>
                        <Icon
                          style={{
                            marginTop: "10px",
                            cursor: "pointer",
                            display: "flex",
                            justifyContent: "center",
                          }}
                          className="favorite-icon outlined-icon"
                          // color="primary.muted"
                          variant="medium"
                          onClick={() => handleWishList(1)}
                        >
                          wish
                        </Icon>

                        <Typography fontSize="10px">Add to WishList</Typography>
                      </Typography>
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

                  <FlexBox className="flex" mb="1rem">
                    {iconList.map((item) => (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer noopenner"
                        key={item.iconName}
                      >
                        <Icon size="30px" defaultcolor="auto">
                          {item.iconName}
                        </Icon>
                      </a>
                    ))}
                    {/* <Typography fontSize="10px" ml="4.5rem" mb="0.5rem">
                  Share
                </Typography> */}
                  </FlexBox>
                </Grid>

                <Grid
                  item
                  md={5}
                  xs={12}
                  mb="1rem"
                  alignItems="center"
                  style={{ borderLeft: "1px solid lightgray" }}
                >
                  {product?.product_warranties?.length > 0 && (
                    <>
                        <Typography fontSize="14px" fontWeight="600" mb="0.5rem">
                           { product?.product_warranties?.length == 1 ? "Product Warranty" : "Select Your Product Warranty" }
                        </Typography>
                      {/* <Radio
                name="warranty"
                mb="1.5rem"
                color="secondary"
                label={
                  <Typography ml="6px" fontWeight="300" fontSize="12px">
                    1 year Manufacturing Warranty - Free
                  </Typography>
                }
              /> */}
                       {product?.product_warranties ?.length > 1 &&
                         product?.product_warranties?.map((warranty) => (
                          console.log("warranty", warranty),
                          <Radio
                            value={warranty?.id}
                            onChange={(e) => (
                              setProductWarranty(parseInt(e.target.value)),
                              setWarrantyValue(warranty?.warranty_value),
                              setWarrantyType(warranty?.warranty_value_type)
                            )}
                            mb=".5rem"
                            color="secondary"
                            name="warranty"
                            // checked={warranty?.warranty_value===0 ? true : false}
                            defaultChecked={
                              warranty?.warranty_value === 0 ? true : false
                            }
                            label={
                              <Typography
                                ml="6px"
                                fontWeight="300"
                                fontSize="12px"
                              >
                                {warranty?.warranty_title} :{" "}
                                {warranty?.warranty_value === 0
                                  ? "Free"
                                  : warranty?.warranty_value}{" "}
                                {warranty?.warranty_value_type ===
                                  "PERCENTAGE" && warranty?.warranty_value !== 0
                                  ? "%"
                                  : warranty?.warranty_value_type === "" &&
                                    warranty?.warranty_value !== 0
                                  ? "FIX"
                                  : ""}
                              </Typography>
                            }
                          />
                       ))}
                        {product?.product_warranties?.length === 1 && (
                            <Typography ml="6px" fontWeight="300" fontSize="12px">
                                {product?.product_warranties[0]?.warranty_title} :{" "}
                                {product?.product_warranties[0]?.warranty_value === 0
                                    ? "Free"
                                    : product?.product_warranties[0]?.warranty_value}{" "}
                                {product?.product_warranties[0]?.warranty_value_type === "PERCENTAGE" &&
                                product?.product_warranties[0]?.warranty_value !== 0
                                    ? "%"
                                    : product?.product_warranties[0]?.warranty_value_type === "FIX" &&
                                    product?.product_warranties[0]?.warranty_value !== 0
                                        ? "FIX"
                                        : ""}
                            </Typography>
                        )}
                      {/* <Typography fontSize="14px" fontWeight="600" mb="1rem">
                Additional Warranty - Free
              </Typography>
              <Select
                placeholder="Order Status"
                options={WarrantyList}
                mb="1rem"
              /> */}
                      {/* <TextArea
                defaultValue=""
                rows={4}
                mb="2rem"
                borderRadius={10}
                fullwidth
              /> */}
                    </>
                  )}
                </Grid>
              </Grid>

              <Divider mt={4} bg="gray.300" mb="0.5rem" />

              <div
                style={{
                  display: "flex",
                  marginBottom: "15px",
                }}
              >
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value))}
                  style={{
                    width: "50px",
                    height: "40px",
                    textAlign: "center",
                    borderRadius: "5px",
                    border: "0.5px solid #e0e0e0",
                    marginRight: "15px",
                  }}
                />

                <FlexBox>
                    <Button
                        variant="contained"
                        size="small"
                        color="primary"
                        style={{
                            color: "white",
                            cursor: isSpecialBrand || isOutOfStock ? "not-allowed" : "pointer",
                            backgroundColor: isSpecialBrand || isOutOfStock ? "#ccc" : "#4CAF50",
                        }}
                        disabled={
                            isSpecialBrand || isOutOfStock || amount < 1 || amount > product?.quantity
                        }
                        onClick={() => handleCartAmountChange(amount)}
                    >
                        <Icon
                            className="favorite-icon outlined-icon"
                            variant="small"
                            mr=".5rem"
                        >
                            cartLogo
                        </Icon>
                        {isSpecialBrand ? "Call for Enquiry" : "Add to Cart"}
                    </Button>
  {/* <div id="TabbyPromo" /> */}

                  {product.product_condition === "null" && (
                    <FlexBox alignItems="center" ml="20px" mt="-0.5rem">
                      <Icon
                        className="favorite-icon outlined-icon"
                        variant="small"
                        mr=".5rem"
                        color="primary-muted"
                      >
                        condition
                      </Icon>
                      <SemiSpan>Condition:</SemiSpan>
                      <Link href="/shop/fdfdsa">
                        <a>
                          <H6 lineHeight="1" ml="8px">
                            {product.product_condition}
                          </H6>
                        </a>
                      </Link>
                    </FlexBox>
                  )}
                </FlexBox>
              </div>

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
            </Grid>
          </Grid>
        </Box>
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
export default ProductIntro;
