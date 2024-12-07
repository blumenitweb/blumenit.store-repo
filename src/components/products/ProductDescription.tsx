import React from "react";
import { SingleProductProps } from "@redux/types/apiProps";
import Box from "../Box";
import Typography, { H3 } from "../Typography";

export interface ProductDescriptionProps {}

const ProductDescription: React.FC<SingleProductProps> = ({
  ...product
}) => {
  return (
    <>
      <Box>
        {product?.full_description && 
          <>
          <H3 mb="1rem">Description:</H3>
        <Typography mb="1rem" className="description-section">


        <div dangerouslySetInnerHTML={{ __html: product?.full_description && product?.full_description.trim() }}></div>

          {/* {product.full_description} */}
        </Typography>
          </>}
        {/* <H3 mb="1rem">Details:</H3>
        <Typography mb="1rem">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset sheets containing Lorem Ipsum passages, and
          more recently with desktop publishing software like Aldus PageMaker
          including versions of Lorem Ipsum.
        </Typography> */}
          {product?.video_link && (
              <iframe
                  src={product.video_link}
                  width="100%"
                  height="500"
                  allow="autoplay; encrypted-media"
                  title="video"
              />
          )}
      </Box>
    </>
  );
};

export default ProductDescription;
