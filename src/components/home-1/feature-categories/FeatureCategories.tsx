// import categoridata from "@data/categoridata";
import { id } from "date-fns/locale";
import Link from "next/link";
import React from "react";
// import styled from "styled-components";
import Card from "../../Card";
import Container from "../../Container";
import Grid from "../../grid/Grid";
import Typography from "../../Typography";
import styled from "@emotion/styled";
// import NextImage from "next/image";

// const StyledImage = styled(NextImage)`
//   border-radius: 8px;
// `;

const FeatureCategories: React.FC<any> = (data) => {
  return (
    <Container pt={1} mt="40px" mb="40px">
      <Category style={{ textAlign: "center" }}>
        <h1
          style={{
            lineHeight: "1px",
            fontSize: "25px",
            fontFamily: "montserrat",
            fontWeight: "bold",
          }}
          className="featureHEader"
        >
          Featured Categories
        </h1>
        <p
          style={{
            marginBottom: "40px",
            fontFamily: "montserrat",
            fontSize: "14px",
            color: "#333E48",
          }}
        >
          Select Your Desired Product From Your Featured Category !
        </p>
      </Category>

      <Grid container width="100%" spacing={6}>
        {data.data.map((item) => (
          <Grid item lg={1.5} md={2.39} sm={4} xs={4} key={id.toString()}>
            <Link href={`/category?id=${item.id}&type=${item.type}&page=1`}>
              <a>
                <Card
                  display="block"
                  textAlign="center"
                  alignItems="center"
                  p="0.75rem"
                  boxShadow="small"
                  height="100px"
                  borderRadius={5}
                  hoverEffect
                >
                  {/* <StyledImage
                    src={item.icon} 
                    alt="fashion"
                    height="52px"
                    width="52px"
                    objectFit="contain"
                  /> */}
                  <img
                    src={item.icon}
                    alt={item.title}
                    height="52px"
                    width="52px"
                  />
                  <br />
                  <Typography
                    color="#333E48"
                    fontWeight="medium"
                    fontSize="12px"
                  >
                    {item.title}
                  </Typography>
                </Card>
              </a>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

// const categoryList = [
//   "Desktop",
//   "Laptop",
//   "Motherboard",
//   "Processor",
//   "Mobile",
//   "Laptop",
//   "Desktop",
//   "Tablet",
//   "Fashion",
//   "Electronics",
//   "Furniture",
//   "Camera",
//   "Camera",
//   "Electronics",
//   "Desktop",
//   "Tablet",
// ];

const Category = styled.div`
  @media (max-width: 400px) {
    margin-top: -70px;
  }
`;

export default FeatureCategories;
0;
