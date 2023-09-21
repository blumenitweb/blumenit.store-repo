import React, { useEffect,useState } from "react";
 import { H2 } from "@component/Typography";
 import Typography from "@component/Typography";
 import Grid from "@component/grid/Grid";
 import ProductOfferCard from "@component/product-cards/ProductOfferCard";
 import { Paragraph } from "@component/Typography";
 import FlexBox from "@component/FlexBox";
 import Box from "@component/Box";
 import Carousel from "@component/carousel/Carousel";
 import CarouselCardCAT from "@component/carousel-cards/CarouselCardCAT";
 import { API_BASE_URL } from "pages/api/hello";
 import Spinner from "@component/Spinner";

const ProductOffers: React.FC<any> = (data) => {
  const [data1, setData1] = React.useState<any>([]);  
  const [loading, setLoading] = useState(true);

  const callApis = async () => {
    try {
      const [Offer] = await Promise.all([
        fetch(`${API_BASE_URL}/home-data/`),
      ]);

       const data: any = await Offer.json();
       setData1(data?.offer_slider_images);
       setLoading(false);

      } catch (error) {
      console.log(error);
    }
  };



 
  useEffect(() => {
    callApis();
  }, []);


  if (loading) return<Typography  style={{display:"flex",justifyContent:"center"}}>
  <Spinner />
</Typography> 


  return (
    <Typography style={{marginTop:"-74px"}}>

{data1 && (
          <Carousel
            totalSlides={data1?.length}
            visibleSlides={1}
            infinite={true}
            autoPlay={true}
            showDots={true}
            showArrow={false}
            spacing="0px"
          >
            {data1?.map((item: any, ind: any) => (
              <CarouselCardCAT key={ind} item={item} />
            ))}
          </Carousel>
        )}
       





      
        <H2 textAlign="center">Latest Promotions</H2>
        <Paragraph textAlign="center">Checkout the latest & upcoming promotions and offers at Blumen IT</Paragraph>
        <FlexBox mt={4}>
        <Box flex="1 1 0" minWidth="0px">
          <Grid container spacing={6}>
            {data?.data?.map((item, ind) => (
              <Grid item lg={3} sm={6} xs={12} key={ind}>
                <ProductOfferCard hoverEffect {...item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </FlexBox>
    </Typography>
  );
};
 
export default ProductOffers;
