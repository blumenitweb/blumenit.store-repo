import { FC } from "react";
import Link from "next/link";
import NextImage from "next/image";
import styled from "styled-components";
import Card from "@component/Card";
import Grid from "@component/grid/Grid";
import Container from "@component/Container";
import Typography from "@component/Typography";
import { FeaturedCategory } from "@redux/types/apiProps";
import FlexBox from "@component/FlexBox";

const StyledImage: any = styled(NextImage)`
  border-radius: 8px;
`;

// ============================================================
type Props = { data: FeaturedCategory[] };
// ============================================================

const CategoriesSection: FC<Props> = ({ data }) => {
  return (
    <div>
      <FlexBox
        marginBottom="1.5rem"
        justifyContent="space-between"
        // alignItems="center"
        flexDirection="column"
        // textAlign="center"
      >
        <h1
          style={{
            fontSize: "25px",
            fontWeight: "bold",
            margin: 0,
            padding: 0,
          }}
        >
          Featured Categories
        </h1>
        <p
          style={{ padding: 0, margin: 0, fontSize: "14px", color: "#333E48" }}
        >
          Select Your Desired Product From Your Featured Category !
        </p>
      </FlexBox>
      <Grid container spacing={6}>
        {data?.map((item) => (
          <Grid item lg={1.5} md={2.39} sm={4} xs={4} key={item.id} className="feature-box">
            <Link href={`/category?id=${item.id}&type=${item.type}&page=1`}>
              <Card
                cursor="pointer"
                hoverEffect
                p="0.75rem"
                display="flex"
                flexDirection="column"
                borderRadius={8}
                boxShadow="small"
                alignItems="center"
              >
                <StyledImage
                  width={84}
                  alt="fashion"
                  height={84}
                  src={item.icon}
                  objectFit="contain"
                />

                <Typography
                  className="small-font-size"
                  fontWeight="600"
                  fontSize="12px"
                  textAlign="center"
                  marginTop="15px"
                >
                  {item.title}
                </Typography>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default CategoriesSection;
