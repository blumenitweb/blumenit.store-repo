import React from "react";
import dynamic from "next/dynamic";
import Box from "../Box";
import ProductComment from "./ProductComment";
import { SingleProductProps } from "@redux/types/apiProps";
import { useAppSelector } from "@redux/hooks";

// The review form (formik + yup) is only shown to logged-in users, whose auth
// state comes from redux-persist on the client. Loading it client-side keeps
// formik/yup out of the product page bundle for everyone else.
const ReviewForm = dynamic(() => import("./ReviewForm"), { ssr: false });

export interface ProductReviewProps {}

const ProductReview: React.FC<SingleProductProps> = ({ ...product }) => {
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }

  return (
    <Box>
      {product?.product_reviews?.map((item, ind) => (
        <ProductComment {...item} key={ind} />
      ))}
      {userInfo?.status ? <ReviewForm productId={product.id} token={token} /> : null}
    </Box>
  );
};

export default ProductReview;
