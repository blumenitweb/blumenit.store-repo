import React from "react";
import Box from "../Box";
import Typography, { H5, H3 } from "../Typography";
import Card from "@component/Card";
import Divider from "@component/Divider";
import { SingleProductProps } from "@redux/types/apiProps";
import styled from "@emotion/styled";
import Grid from "@component/grid/Grid";

export interface ProductDescriptionProps { }

const ProductSpecification: React.FC<SingleProductProps> = ({
  ...product
}) => {
  return (
    <Box>
      <H3 mb="1rem" fontSize="22px">
        Specifications:
      </H3>
      <Card p="20px 30px" mb="1.5rem">
        {product?.product_specification? (
          <>
          {product?.product_specification?.map((spec, ind) => (
          <>
            <Box bg="customColors.blueHead" borderRadius="2px" p="2px" my="2px" key={ind}>
              <H5 fontSize="22px" fontWeight="200" color="customColors.blueFont">
                {spec.title_name}
              </H5>
            </Box>
            {spec?.specification_values.map((spe, ind) => (
<>
              <Grid mb="0.5rem"   container spacing={3} key={ind}>
                <Grid item xs={12} md={3} lg={3}>
                <Specification   color="text.dark">
                   {spe.key}
                  </Specification>

                </Grid>

                <Grid item xs={12} md={9} lg={9}>
                 

                <Specification style={{float:"left"}}   color="text.dark">
                   {spe.value}   
                 </Specification>

                </Grid>
              </Grid>


<Divider mb="0.5rem" /></>

              // <><FlexBox    mb="0.5rem" key={ind}>
              //   <Specification   color="text.dark">
              //     {spe.key}
              //   </Specification>

              //   <Specification style={{float:"left"}}   color="text.dark">
              //     {spe.value}  
              //   </Specification>
              // </FlexBox><Divider mb="0.5rem" /></>
            ))}
          </>
        ))}
          </>
        )
        : (
          <Typography fontSize="14px" color="text.dark">
            No specification found
          </Typography>
        )}
      </Card>
    </Box>
  );
};

export const Specification = styled.div`
  font-size: 14px;
    @media only screen and (max-width: 400px) {
    width: 50%;
   }

`

export default ProductSpecification;
