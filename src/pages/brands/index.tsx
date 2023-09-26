import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React from "react";
import AllBrands from "@component/brands/AllBrands";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import { AllBrandlistProps } from "@redux/types/apiProps";
const Brand = ({
  data,
}:
  InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <div>
      <AllBrands data={data} />
    </div>
  );
};

Brand.layout = CheckoutNavLayout;

export default Brand;

export const getServerSideProps: GetServerSideProps = async () => {
  const [res] = await Promise.all([fetch(`${API_BASE_URL}/brand-list/`)]);

  const data: AllBrandlistProps = await res.json();

  return { props: { data } };
};
