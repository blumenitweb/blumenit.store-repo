import React from "react";
import { H5 } from "@component/Typography";
import Typography from "@component/Typography";
import Grid from "@component/grid/Grid";
import Icon from "@component/icon/Icon";
import { Paragraph } from "@component/Typography";
import FlexBox from "@component/FlexBox";
import Card from "@component/Card";
import { Small } from "@component/Typography";
import styled from "@emotion/styled";
import Button from "@component/buttons/Button";
import { APP_URL } from "pages/api/hello";
import { useRouter } from "next/router";
import { IConButton } from "@component/order-detail/OrderSummary";

const OfferDetails: React.FC<any> = (offer) => {
  const router = useRouter();
  const offerData = offer?.offer;
  // calculate the time left
  const [time, setTime] = React.useState(null);
  const calculateTimeLeft = () => {
    let current_date_time = new Date().getTime();
    let end_date = new Date(offerData?.end_date).getTime();
    let difference = end_date - current_date_time;
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    setTime(timeLeft);
  };

  setInterval(calculateTimeLeft, 1000);
  const shareUrl = `${APP_URL}/product-offer/${router.query.id}?id=${router.query.id}`;
  const iconList = [
    {
      iconName: "facebook",
      url: `http://www.facebook.com/sharer.php?u=${shareUrl}`,
    },
    {
      iconName: "whatsapp",
      url: `https://api.whatsapp.com/send?text=${shareUrl}`,
    },
  ];

  return (
    <Typography ml="10%" mr="10%">
      <Card pl={4} pr={4}>
        <a href="/product-offer">
          <FlexBox mb={3} pt={4}>
            <Icon>arrow-left-long</Icon>
            <H5 ml={1}>Offer Details</H5>
          </FlexBox>
        </a>
        <Paragraph mb={3} borderBottom="1px solid #ECEDF1"></Paragraph>
        <Grid container spacing={6}>
          <Grid item lg={7} md={6} sm={12} xs={12}>
            <img width="100%" src={`${offerData?.thumbnail}`} />
          </Grid>
          <Grid item lg={5} md={6} sm={12} xs={12}>
            <Typography>
              <Paragraph fontSize={22}>
                {offerData?.title && offerData?.title}
              </Paragraph>
              <Paragraph fontSize={18}>
                {offerData?.short_description && offerData?.short_description}
              </Paragraph>
            </Typography>
            <Typography mt={2} display="flex">
              <Icon size="18px">calender</Icon>
              <Small fontSize={16} ml={1}>
                {" "}
                {offerData?.start_date?.slice(0, 10)} to{" "}
                {offerData?.end_date?.slice(0, 10)}{" "}
              </Small>
            </Typography>
            {/* <Typography mt={2} display="flex">
                            <Icon size="18px">home</Icon>
                            <Small fontSize={16} ml={1}>All Branch </Small>
                        </Typography> */}
            <Typography mt={4}>
              <Paragraph fontSize={18}>OFFERS END IN</Paragraph>
              <FlexBox justifyContent="space-between">
                <Typography>
                  <FlexBox>
                    <Button
                      mt={1}
                      mr={1}
                      style={{
                        color: "#ffff",
                        fontSize: "16px",
                        fontWeight: "500",
                        width: "0px",
                      }}
                      bg="#F26623"
                    >
                      {time?.days}
                    </Button>
                    {/* <Button mt={1}   style={{color:"#ffff",fontSize:"16px",fontWeight:"500",width:"0px"}} bg="#F26623">7</Button> */}
                  </FlexBox>
                  <Paragraph mt={1} textAlign="center">
                    DAYS
                  </Paragraph>
                </Typography>
                <Typography>
                  <FlexBox>
                    <Button
                      mt={1}
                      mr={1}
                      style={{
                        color: "#ffff",
                        fontSize: "16px",
                        fontWeight: "500",
                        width: "0px",
                      }}
                      bg="#F26623"
                    >
                      {time?.hours}
                    </Button>
                    {/* <Button mt={1}   style={{color:"#ffff",fontSize:"16px",fontWeight:"500",width:"0px"}} bg="#F26623">3</Button> */}
                  </FlexBox>
                  <Paragraph mt={1} textAlign="center">
                    HOURS
                  </Paragraph>
                </Typography>
                <Typography>
                  <FlexBox>
                    <Button
                      mt={1}
                      mr={1}
                      style={{
                        color: "#ffff",
                        fontSize: "16px",
                        fontWeight: "500",
                        width: "0px",
                      }}
                      bg="#F26623"
                    >
                      {time?.minutes}
                    </Button>
                    {/* <Button mt={1}   style={{color:"#ffff",fontSize:"16px",fontWeight:"500",width:"0px"}} bg="#F26623">7</Button> */}
                  </FlexBox>
                  <Paragraph mt={1} textAlign="center">
                    MINUTES
                  </Paragraph>
                </Typography>
                <Typography>
                  <FlexBox>
                    <Button
                      mt={1}
                      mr={1}
                      style={{
                        color: "#ffff",
                        fontSize: "16px",
                        fontWeight: "500",
                        width: "0px",
                      }}
                      bg="#F26623"
                    >
                      {time?.seconds}
                    </Button>
                    {/* <Button mt={1}   style={{color:"#ffff",fontSize:"16px",fontWeight:"500",width:"0px"}} bg="#F26623">1</Button> */}
                  </FlexBox>
                  <Paragraph mt={1} textAlign="center">
                    SECONDS
                  </Paragraph>
                </Typography>
              </FlexBox>
            </Typography>

            <Typography mt={4}>
              <Paragraph fontSize={18}>
                Click below links to check out our best prices:
              </Paragraph>
              <a href={`/product-offer/list?id=${offerData?.id}&page=1`}>
                <Button
                  mt={1}
                  style={{
                    color: "#ffff",
                    fontSize: "16px",
                    fontWeight: "500",
                  }}
                  bg="#F26623"
                >
                  Buy Offer Product
                </Button>
              </a>
            </Typography>

            <Typography mt={4}>
              <Paragraph fontSize={18}>Share</Paragraph>
              <FlexBox mt={2}>
                {iconList.map((item) => (
                  <IConButton style={{ fontSize: "11px", marginRight: "18px" }}>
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
                  </IConButton>
                ))}
              </FlexBox>
            </Typography>
          </Grid>
        </Grid>
        <Paragraph mt={3} mb={3} borderBottom="1px solid #ECEDF1"></Paragraph>
        <Typography style={{ paddingBottom: "30px" }} fontSize={18}>
          {/* {offerData?.full_description && offerData?.full_description} */}
          <ViewDescriptionContainer>
            <div
              dangerouslySetInnerHTML={{
                __html:
                  offerData?.full_description &&
                  offerData?.full_description.trim(),
              }}
            ></div>
          </ViewDescriptionContainer>
        </Typography>{" "}
      </Card>
    </Typography>
  );
};

export const TH = styled.th`
  border: 1px solid #dddddd;
  text-align: left;
  padding: 8px;
  font-size: 18px;
`;
export const TD = styled.td`
  border: 1px solid #dddddd;
  text-align: left;
  padding: 8px;
  font-size: 18px;
`;

const ViewDescriptionContainer = styled.div`
  display: flex;
  table {
    border-collapse: collapse;
    border: 1px solid #000;
  }

  td,
  th {
    border: 1px solid #000;
    padding: 10px;
  }
`;
export default OfferDetails;
