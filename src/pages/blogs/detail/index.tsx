import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React from "react";
import BlogDetails from "@component/blog/BlogDetails";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL, APP_URL } from "pages/api/hello";
import Head from "next/head";
import { useRouter } from "next/router";

const Detail = ({
  blogDetail,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const shareUrl = `${APP_URL}/blogs/detail?slug=${router.query.slug}`;
  return (
    <div>
      <Head>
        <title>{blogDetail.title}</title>
        <meta property="og:url" content={shareUrl} />
        <meta property="og:title" content={blogDetail.meta_title} />
        <meta property="og:description" content={blogDetail.meta_description} />
        <meta property="og:image" content={blogDetail.meta_image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
      </Head>
      <BlogDetails blogDetail={blogDetail} />
    </div>
  );
};

Detail.layout = CheckoutNavLayout;

export default Detail;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { slug } = context.query;
  const [blogDetailRes] = await Promise.all([
    fetch(`${API_BASE_URL}/blog-details/${slug}`),
  ]);
  const [blogDetail] = await Promise.all([blogDetailRes.json()]);
  return { props: { blogDetail } };
};
