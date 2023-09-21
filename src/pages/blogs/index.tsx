import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React from "react";
import AllBolg from "@component/blog/AllBlog";
import { GetServerSideProps, InferGetServerSidePropsType } from "next/types";
import { API_BASE_URL } from "pages/api/hello";
import { BlogListProps } from "@redux/types/apiProps";
const Blog = ({
  data,
}: 
InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <div>
      {data?.msg ? (<div style={{textAlign: "center", margin: "40px"}}>No blogs available</div>) :
        <AllBolg data={data} />
      }
    </div>
  );
};

Blog.layout = CheckoutNavLayout;

export default Blog;

export const getServerSideProps: GetServerSideProps = async () => {
  const [res] = await Promise.all([fetch(`${API_BASE_URL}/blog-list/`)]);

  const data: BlogListProps = await res.json();

  return { props: { data } };
};
