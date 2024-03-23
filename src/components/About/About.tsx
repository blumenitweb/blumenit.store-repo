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
              <Grid item lg={12} md={12} sm={12} xs={12}>
                    <Paragraph fontFamily="Montserrat" color="#000" fontWeight={800} fontSize={25}>
                      Welcome To Our <span style={{color:"#F73F00"}}> BLUMEN COMPUTER TRADING LLC.</span>
                    </Paragraph>

                    <div className="about-para">
                      Our online store name is <span>Blumenit.com.</span> <span>Blumenits</span> actual role is on behalf of
                      <span> BLUMEN COMPUTER TRADING LLC,</span> which was established in 2015. Blumen was born to become
                      the best destination for computer enthusiasts
                      and offers the finest custom-built computer gaming systems. We are a leading Computer components
                      retail & wholesaler in Dubai, across UAE, Middle East, Africa and CIS countries. Our online
                      store <span>blumenit</span> officially announced in January 2024. Our product range consists of Computer
                      components,Gaming Peripherals, Gaming PC, Laptops, Desktop systems, Networking Products, Printers,
                      Toner crtridge, Ink Supplies, Projectors, POS, Office Supplies, and other Electronics.
                    </div>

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
                    Our <span style={{ color: "#F73F00" }}> Vision</span>
                  </Paragraph>

                  <Paragraph fontSize={16} mt={2} pl="6%" pr="6%" className="sub-para">
                    <span>blumenit</span>  offers build custom gaming PC of your dreams. Based on your budget we customize your gaming pc.
                    Arranging all computing products including gamer all demand would be arranged under a blumenit roof.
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
                    Our <span style={{ color: "#F73F00" }}> Mission</span>
                  </Paragraph>
                  <Paragraph fontSize={16} mt={2} pl="6%" pr="6%" className="sub-para">
                    From <span>blumenit.com</span> anyone can buy all types of Gaming pc, Computers such as laptop-desktop, computer
                    components, total gaming solution, parts, accessories, monitors and peripherals. And we committed to
                    deliver to your home or office with our express delivery process. Keeps free shipping across the UAE,
                    also committing to arrange delivery goods Middle East, Africa & CIS.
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
                    Our <span style={{ color: "#F73F00" }}> Goals</span>
                  </Paragraph>
                  <Paragraph fontSize={16} mt={2} pl="6%" pr="6%" className="sub-para">
                    To make you happy by delivering your daily IT needs whenever your demand comes on.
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
                Our Promise <span style={{ color: "#F73F00" }}> To You</span>
              </Paragraph>
              <div className="about-para">
                To give you best support by giving original products you need with committed warranty & service
              </div>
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
                        mt={1}
                        fontFamily="Montserrat"
                        color="#2C5DAA"
                        fontWeight={800}
                        fontSize={20}
                    >
                      Customer <span style={{ color: "#F73F00" }}> Relationship</span>
                    </Paragraph>
                    <Paragraph fontSize={16} mt={3} width="80%" className="sub-para">
                      Our team is spread throughout the region in order to support all <span>blumenit</span> users wherever they are.
                      Working harder to make your online shopping experience better. <span>blumenit</span> committed to serving quality
                      service and puts the best standards with our client, which makes a great relationship between
                      blumenit & customer.
                    </Paragraph>
                    <Paragraph
                        mt={2}
                        mr="85%"
                        borderBottom="3px solid #F73F00"
                    ></Paragraph>
                  </Typography>
                </Grid>
                <Grid item lg={4} md={4} sm={6} xs={12}>
                  <Typography className="proItem">
                    <img width="80%" src={data?.our_target_market_image} />
                    <Paragraph
                        mt={1}
                        fontFamily="Montserrat"
                        color="#2C5DAA"
                        fontWeight={800}
                        fontSize={20}
                    >
                      Our Target <span style={{ color: "#F73F00" }}> Client & Market</span>
                    </Paragraph>
                    <Paragraph fontSize={16} mt={3} width="80%" className="sub-para">
                      In the gaming segment our target end-user. And Wholesale & b2b business we prepare channels in UAE
                      & export as mentioned earlier.
                    </Paragraph>
                    <Paragraph
                        mt={2}
                        mr="85%"
                        borderBottom="3px solid #F73F00"
                    ></Paragraph>
                  </Typography>
                </Grid>
                <Grid item lg={4} md={4} sm={6} xs={12}>
                  <Typography className="proItem">
                    <img width="80%" src={data?.retail_wholesale_trade_image} />
                    <Paragraph
                        mt={1}
                        fontFamily="Montserrat"
                        color="#2C5DAA"
                        fontWeight={800}
                        fontSize={20}
                    >
                      To Grow Better <span style={{ color: "#F73F00" }}> Business</span>
                    </Paragraph>
                    <Paragraph fontSize={16} mt={3} width="80%">
                      We are constantly looking at our way to do things and looking for ways to improve our end product,
                      improve our client relationship skills. And become more efficient at what we do now which ultimately
                      drives greater profitability.
                    </Paragraph>
                    <Paragraph
                        fontSize={16}
                        mt={2}
                        mr="85%"
                        borderBottom="3px solid #F73F00"
                    ></Paragraph>
                  </Typography>
                </Grid>
              </Grid>
            </Promise>
          </Card>


          <Typography style={{ marginTop: "30px", textAlign: "center" }}>
            <Grid container spacing={6}>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <Paragraph fontFamily="Montserrat" color="#000" fontWeight={800} fontSize={25}>
                  <span style={{color:"#F73F00"}}> Blumenit</span>
                </Paragraph>

                <div className="about-para">
                  Finally we again confirm & assuring that <span>blumenit.com.</span> is owned and managed by <span>Blumen Computer Trading LLC</span>
                </div>

              </Grid>
            </Grid>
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
