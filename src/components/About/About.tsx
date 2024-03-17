import React from "react";
import Container from "@component/Container";
import { Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";
import Card from "@component/Card";
import Typography from "@component/Typography";
import FlexBox from "@component/FlexBox";
import styled from "styled-components";

const AboutUs: React.FC<any> = ({ data }) => {
  
  return (
    <>
      <link rel="stylesheet" type="text/css" href="../css/style.css" />
      <div>
        <Container mb={5}>
          <Typography
              className="custom-about"
              style={{
                backgroundRepeat: "no-repeat",
                borderRadius: "10px",
                backgroundSize: "100% 100%",
                backgroundPosition: "center",
                textAlign: "center",
              }}
          >
            {/*<Paragraph
            padding="17%"
            textAlign="center"
            color="#ffff"
            fontWeight={800}
            fontSize={40}
          >
           B2B Sales
          </Paragraph>*/}
          </Typography>

          <Typography style={{ marginTop: "30px" }}>
            <Grid container spacing={6}>
              <Grid item lg={4} md={4} sm={12} xs={12}>
                <img width="100%" src={data?.our_values_image} />
              </Grid>
              <Grid item lg={8} md={8} sm={12} xs={12}>
                <Paragraph color="#012147">Get Introduction</Paragraph>
                <Paragraph
                    width="150px"
                    borderBottom="1px solid #CCCCE3"
                ></Paragraph>
                {/* <Paragraph>{data?.our_values}</Paragraph> */}
                <div
                    dangerouslySetInnerHTML={{
                      __html: data?.our_values && data?.our_values.trim(),
                    }}
                ></div>
                {/* <Paragraph width="150px" borderBottom="1px solid #CCCCE3"></Paragraph>
                    <Paragraph fontFamily="Montserrat" color="#2C5DAA" fontWeight={800} fontSize={25}>Welcome To Our<br/><span style={{color:"#1CAB8F"}}>Blumen Computers</span></Paragraph>
                    <Typography fontSize={16} >Blumen started in the month of September 2015.</Typography>
                    <div style={{width:"95%"}}>
                    <Typography color="#012147" mt={2} fontSize={22} fontWeight="bold" >Our Values:</Typography>
                    <Typography fontSize={16}>to spread technological happiness by sharing every information essential. Dreaming to make a colorful technological world piece by create an easy supply chain for quality IT products. For that blumen planned to keep maintaining supply world top brands of IT parts & software reach to the end-users. This concept now brought to a perfection by the blumen collective of creators & a lots of technology users. Today blumen are sold in more than 10 countries and working for every content</Typography>
                    <Typography fontSize={16} mt={3}>Blumen features an almost endless variety of all famous IT bands, models using broad specturm of every new technologies, component varieties, laptop, desktop, printers, AIO, software & gamers demand petterns.</Typography>

                    </div> */}
              </Grid>
            </Grid>
          </Typography>

          <Typography
              style={{
                marginTop: "30px",
                paddingLeft: "10%",
                paddingRight: "10%",
              }}
          >
            <Grid container spacing={6}>
              <Grid item lg={4} md={4} sm={6} xs={12}>
                <div style={{ textAlign: "center" }}>
                  <img width="40%" src="/assets/images/about/Our Vision.png" />
                  <Paragraph
                      mt={1}
                      fontFamily="Montserrat"
                      color="#2C5DAA"
                      fontWeight={800}
                      fontSize={20}
                  >
                    Our <span style={{ color: "#1CAB8F" }}> Vision</span>
                  </Paragraph>

                  <Paragraph fontSize={16} mt={2} pl="6%" pr="6%">
                    {" "}
                    {data?.our_vision}{" "}
                  </Paragraph>
                </div>
              </Grid>
              <Grid item lg={4} md={4} sm={6} xs={12}>
                <Typography style={{ textAlign: "center" }}>
                  <img width="40%" src="/assets/images/about/Our Mission.png" />

                  <Paragraph
                      mt={1}
                      fontFamily="Montserrat"
                      color="#2C5DAA"
                      fontWeight={800}
                      fontSize={20}
                  >
                    Our <span style={{ color: "#1CAB8F" }}> Mission</span>
                  </Paragraph>
                  <Paragraph fontSize={16} mt={2} pl="6%" pr="6%">
                    {" "}
                    {data?.our_mission}{" "}
                  </Paragraph>
                </Typography>
              </Grid>
              <Grid item lg={4} md={4} sm={6} xs={12}>
                <Typography style={{ textAlign: "center" }}>
                  <img width="40%" src="/assets/images/about/Our Goals.png" />

                  <Paragraph
                      mt={1}
                      fontFamily="Montserrat"
                      color="#2C5DAA"
                      fontWeight={800}
                      fontSize={20}
                  >
                    Our <span style={{ color: "#1CAB8F" }}> Goals</span>
                  </Paragraph>
                  <Paragraph fontSize={16} mt={2} pl="6%" pr="6%">
                    {data?.our_goals}
                  </Paragraph>
                </Typography>
              </Grid>
            </Grid>
          </Typography>
        </Container>

        <Typography>
          <Card pt={3} pb={5}>
            <Typography style={{ textAlign: "center", backgroundColor: "#ffff" }}>
              <Paragraph mb={1} pt={3} color="#012147">
                We Keep
              </Paragraph>
              <Paragraph
                  mb={2}
                  mr="45%"
                  ml="45%"
                  borderBottom="1px solid #CCCCE3"
              ></Paragraph>
              <Paragraph color="#2C5DAA" fontWeight={900} fontSize={30}>
                Our Promise <span style={{ color: "#1CAB8F" }}> To You</span>
              </Paragraph>
              <Paragraph fontSize={16}>{data?.promise_text} </Paragraph>
            </Typography>

            <Promise
                style={{
                  marginTop: "30px",
                  paddingLeft: "10%",
                  paddingRight: "10%",
                }}
            >
              <Grid container spacing={6}>
                <Grid item lg={4} md={4} sm={6} xs={12}>
                  <Typography className="proItem">
                    <img width="80%" src={data?.customer_relationship_image} />
                    <Paragraph
                        fontSize={16}
                        mt={2}
                        fontFamily="Montserrat"
                        color="#2C5DAA"
                    >
                      Customer{" "}
                      <span style={{ color: "#1CAB8F" }}> Relationship</span>
                    </Paragraph>
                    <Paragraph fontSize={16} mt={3} width="80%">
                      {data?.customer_relationship}{" "}
                    </Paragraph>
                    <Paragraph
                        mt={2}
                        mr="85%"
                        borderBottom="3px solid #1CAB8F"
                    ></Paragraph>
                  </Typography>
                </Grid>
                <Grid item lg={4} md={4} sm={6} xs={12}>
                  <Typography className="proItem">
                    <img width="80%" src={data?.our_target_market_image} />
                    <Paragraph
                        fontSize={16}
                        mt={2}
                        fontFamily="Montserrat"
                        color="#2C5DAA"
                    >
                      Our Target <span style={{ color: "#1CAB8F" }}> Market</span>
                    </Paragraph>
                    <Paragraph fontSize={16} mt={3} width="80%">
                      {" "}
                      {data?.our_target_market}
                    </Paragraph>
                    <Paragraph
                        mt={2}
                        mr="85%"
                        borderBottom="3px solid #1CAB8F"
                    ></Paragraph>
                  </Typography>
                </Grid>
                <Grid item lg={4} md={4} sm={6} xs={12}>
                  <Typography className="proItem">
                    <img width="80%" src={data?.retail_wholesale_trade_image} />
                    <Paragraph
                        fontSize={16}
                        mt={2}
                        fontFamily="Montserrat"
                        color="#2C5DAA"
                    >
                      Retail &{" "}
                      <span style={{ color: "#1CAB8F" }}> & Wholesale Trade</span>
                    </Paragraph>
                    <Paragraph fontSize={16} mt={3} width="80%">
                      {" "}
                      {data?.retail_wholesale_trade}
                    </Paragraph>
                    <Paragraph
                        fontSize={16}
                        mt={2}
                        mr="85%"
                        borderBottom="3px solid #1CAB8F"
                    ></Paragraph>
                  </Typography>
                </Grid>
              </Grid>
            </Promise>
          </Card>

          <Typography pt="30px">
            <Typography style={{ textAlign: "center" }}>
              <Paragraph fontSize={16} mb={1} pt={3} color="#012147">
                Our Vission
              </Paragraph>
              <Paragraph
                  mb={2}
                  mr="45%"
                  ml="45%"
                  borderBottom="1px solid #CCCCE3"
              ></Paragraph>
              <Paragraph color="#2C5DAA" fontWeight={900} fontSize={30}>
                To Grow <span style={{ color: "#1CAB8F" }}> Better Business</span>
              </Paragraph>
              <Paragraph fontSize={16}> {data?.footer_text} </Paragraph>
            </Typography>

            <Typography mt={4}>
              <Grid container spacing={6}>
                <Grid item lg={2} md={2} sm={3} xs={12}>
                  <About>
                    <img className="SideImg" src="/assets/images/about/up.png" />
                  </About>
                </Grid>

                <Grid item lg={8} md={8} sm={12} xs={12}>
                  <FlexBox pl="2%" pr="2%" justifyContent="space-between">
                    <Typography style={{ textAlign: "center" }}>
                      <img
                          width="30%"
                          src="/assets/images/about/Innovation.png"
                      />
                      <Paragraph fontSize={16}>Innovation</Paragraph>
                    </Typography>

                    <Typography style={{ textAlign: "center" }}>
                      <img
                          width="30%"
                          src="/assets/images/about/Business Strategy.png"
                      />
                      <Paragraph fontSize={16}>Business Strategy</Paragraph>
                    </Typography>

                    <Typography style={{ textAlign: "center" }}>
                      <img
                          width="30%"
                          src="/assets/images/about/Competitive.png"
                      />
                      <Paragraph fontSize={16}>Competitive</Paragraph>
                    </Typography>
                  </FlexBox>
                  <FlexBox mt={4} pl="2%" pr="2%" justifyContent="space-between">
                    <Typography style={{ textAlign: "center" }}>
                      <img
                          width="30%"
                          src="/assets/images/about/Improvement.png"
                      />
                      <Paragraph fontSize={16}>Improvement</Paragraph>
                    </Typography>

                    <Typography style={{ textAlign: "center" }}>
                      <img
                          width="30%"
                          src="/assets/images/about/Customer Relationship.png"
                      />
                      <Paragraph fontSize={16}>Customer Relationship</Paragraph>
                    </Typography>

                    <Typography style={{ textAlign: "center" }}>
                      <img
                          width="30%"
                          src="/assets/images/about/Satisfaction.png"
                      />
                      <Paragraph fontSize={16}>Satisfaction</Paragraph>
                    </Typography>
                  </FlexBox>
                </Grid>

                <Grid item lg={2} md={2} sm={3} xs={12}>
                  <About>
                    <img
                        className="SideImg"
                        src="/assets/images/about/down.png"
                    />
                  </About>
                </Grid>
              </Grid>
            </Typography>
          </Typography>
        </Typography>
      </div>
    </>
  );
};

export const Promise = styled.div`
  @media (max-width: 768px) {
    .proItem {
      margin-left: 15%;
    }
  }
`;
export const About = styled.div`
  margin-top: 40%;
  .SideImg {
    width: 70%;
  }

  @media (max-width: 768px) {
    margin-top: 0%;
    .SideImg {
      width: 40%;
      display: flex;
      justify-content: center;
      margin-left: 30%;
    }
  }
`;

export default AboutUs;
