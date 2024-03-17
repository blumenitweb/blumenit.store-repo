import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React from "react";
import Container from "@component/Container";
import AllBolg from "@component/blog/AllBlog";
import { GetServerSideProps, InferGetServerSidePropsType } from "next/types";
import { API_BASE_URL } from "pages/api/hello";
import { BlogListProps } from "@redux/types/apiProps";
import Typography, {Paragraph} from "@component/Typography";
const Blog = ({
  data,
}: 
InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <>
        <link rel="stylesheet" type="text/css" href="../css/style.css" />
        <Container>
            <Typography
                className="custom-blog"
                style={{
                    backgroundRepeat: "no-repeat",
                    borderRadius: "3px",
                    marginTop: "-20px",
                    backgroundSize: "100% 100%",
                    backgroundPosition: "center",
                    textAlign: "center",
                    marginBottom: "50px"
                }}
            >
                <Paragraph padding="17%" textAlign="center" color="#ffff" fontWeight={800} fontSize={40}> </Paragraph>

            </Typography>
            <div>
                {data?.msg ? (<div style={{textAlign: "center", margin: "40px"}}>No blogs available</div>) :
                    <AllBolg data={data} />
                }
            </div>
        </Container>
    </>
  );
};

Blog.layout = CheckoutNavLayout;

export default Blog;

export const getServerSideProps: GetServerSideProps = async () => {
  const [res] = await Promise.all([fetch(`${API_BASE_URL}/blog-list/`)]);

  const data: BlogListProps = await res.json();

  return { props: { data } };
};
