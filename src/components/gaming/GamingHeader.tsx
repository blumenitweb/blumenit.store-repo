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
export interface GamingProps {
  className?: string;
  data?: any;
  data2?: any;
}

const GamingHeader: React.FC<GamingProps> = ({ className, data, data2 }) => {
  const router = useRouter();

  return (
    <StyledGaming style={{marginTop:"-68px"}} className={className}>
      <Container>
        {data && (
          <Carousel
            totalSlides={data?.length}
            visibleSlides={1}
            infinite={true}
            autoPlay={true}
            showDots={true}
            showArrow={false}
            spacing="0px"
          >
            {data.map((item: any, ind: any) => (
              <CarouselCardCAT key={ind} item={item} />
            ))}
          </Carousel>
        )}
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
