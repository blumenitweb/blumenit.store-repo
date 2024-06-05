import Card from "@component/Card";
import React from "react";
import { useAppSelector } from "@redux/hooks";
// import Card from "../Card";
import Container from "../Container";
import FlexBox from "../FlexBox";
import Grid from "../grid/Grid";
import Link from "next/link";
// import Icon from "../icon/Icon";
// import { H4, SemiSpan } from "../Typography";

const Section12: React.FC = () => {
  const homeInfo = useAppSelector((state) => state.homeData.homeInfo);
  const serviceList = [
    /*{
      image: "/assets/images/icon1.png",
      title: "CUSTOMER CARE",
      description: "Free shipping in all order",
      link:"/"

    },*/
    {
      image: "/assets/images/icon2.png",
      title: "QUOTE FOR CORPORATE",
      description: `${homeInfo[0]?.email}`,
      link:"/corporate"
    },
    {
      image: "/assets/images/icon3.png",
      title: "B2B",
      description: "blumencomputer@gmail.com",
      link:"/request-quote"

    },
    {
      image: "/assets/images/icon4.png",
      title: "INCLUSIVE VAT",
      description: "All prices include VAT",
      link:"/"

    },
  ];
  return (
    <Container  mb="12px">
      <Card style={{
        padding: " 0px 20px",
      }}>
         <Grid container spacing={6}>
        {serviceList.map((item, ind) => (
          <Grid style={{cursor:"pointer"}} item lg={4} md={6} xs={12} key={ind}>
             <Link  href={`${item?.link}`}>
             <FlexBox alignItems="center" justifyContent="center">
              <img src={item.image} alt="section12" />
              {item.title} <br />
              {item.description}
            </FlexBox>
             
             </Link>
          </Grid>
        ))}
      </Grid>
      </Card>
     
      {/* </Card> */}
    </Container>
  );
};



export default Section12;
