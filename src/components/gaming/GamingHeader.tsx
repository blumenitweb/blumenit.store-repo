import Card from "@component/Card";
import CarouselCardCAT from "@component/carousel-cards/CarouselCardCAT";
import Carousel from "@component/carousel/Carousel";
import Container from "@component/Container";
import Grid from "@component/grid/Grid";
import Hidden from "@component/hidden/Hidden";
import React from "react";
import { StyledGaming } from "./GamingStyled";
import { useRouter } from "next/router";
import Typography from "@component/Typography";
import {StyledCarouselCard1CAT} from "@component/carousel-cards/CarouselCardStyle";
import {CarouselCard2} from "@component/new-home-page/carousel-cards";
export interface GamingProps {
  className?: string;
  data?: any;
  data2?: any;
}

const GamingHeader: React.FC<GamingProps> = ({ className, data, data2 }) => {
  const router = useRouter();

  return (
    <StyledGaming className={className}>
      <Container>
          <Carousel
              spacing="0px"
              totalSlides={5}
              infinite={true}
              showDots={true}
              autoPlay={true}
              visibleSlides={1}
              showArrow={false}
              interval={4000}
          >
            <CarouselCard2
                mode="dark"
                title="Gaming Banner 1"
                bgImage={"/gaming-banner/g-banner-01.png"}
                subTitle="Gaming Banner 1"
            />
            <CarouselCard2
                mode="dark"
                title="Gaming Banner 2"
                bgImage={"/gaming-banner/g-banner-2.jpg"}
                subTitle="Gaming Banner 2"
            />
            <CarouselCard2
                mode="dark"
                title="Gaming Banner 3"
                bgImage={"/gaming-banner/g-banner-3.jpg"}
                subTitle="Gaming Banner 3"
            />
            <CarouselCard2
                mode="dark"
                title="Gaming Banner 4"
                bgImage={"/gaming-banner/banner-1.png"}
                subTitle="Gaming Banner 4"
            />
            <CarouselCard2
                mode="dark"
                title="Gaming Banner 5"
                bgImage={"/gaming-banner/banner-2.png"}
                subTitle="Gaming Banner 5"
            />
            {/*{carouselData.map((item, index) => (
          <CarouselCard2
            key={index}
            mode="dark"
            title={item.bold_text}
            bgImage={item.image}
            // bgImage={"/blumen-banner.jpg"}

            // category={item.category}
            // discount={item.discount}
            subTitle={item.small_text}
          />
        ))}*/}
        </Carousel>
        <Hidden mt={4} down="sm">
          <Grid container spacing={4} className="imgalign">
            {data2?.map((item: any, ind: any) => (
              <Grid item lg={3} md={3} sm={3} xs={3}>
                <Card
                  onClick={() =>
                    router.push(`category?id=${item.id}&type=sub&page=1`)
                  }
                  className="gamingCard"
                  backgroundColor={backgroundColor[ind]}
                  key={ind}
                >
                  <p>{item?.title && item?.title}</p>
                  <img
                    src={item?.icon && item?.icon}
                    alt="apple-watch-1"
                    className="posterimg"
                    width="50%"
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Hidden>
        <Hidden up="sm">
          <Grid container spacing={0} className="imgalign">
            {/* <Grid item lg={3} md={4} sm={0} xs={0} alignItems="center" className="gridnone">
              {""}
            </Grid> */}
            {data2?.map((item: any, ind: any) => (
              <Grid item lg={3} md={3} sm={3} xs={4}>
                <Card
                  onClick={() =>
                    router.push(`category?id=${item.id}&type=sub&page=1`)
                  }
                  className="mobilegamingCard"
                  backgroundColor={backgroundColor[ind]}
                  key={ind}
                >
                   <Typography>
                   <p style={{textAlign:"center"}}>{item?.title && item?.title}</p>
                  <img
                    src={item?.icon && item?.icon}
                    alt="apple-watch-1"
                    className="posterimg"
                    width="100%"
                  />
                   </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Hidden>
      </Container>
    </StyledGaming>
  );
};

const backgroundColor = [
  "#FFB3BA",
  "#FFDFBA",
  "#BAFFC9",
  "#BAE1FF",
  "#D4CBEE",
  "#E4C1F9",
  "#EDE7B1",
  "#97E8EF",
];

export default GamingHeader;
