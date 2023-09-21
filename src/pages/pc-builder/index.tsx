import React, { useEffect } from "react";
import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import PcBuild from "@component/pc-builder/PcBuild";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import { CategoriesProps } from "@redux/types/apiProps";

import {
  initilizePcBuilder,
  
  selectPcbuilderItems,

} from "@redux/reducers/pcBuilderReducer";
import { useDispatch } from "react-redux";

import { useSelector } from "react-redux";

const pcBuilder = ({
  pccategoriesData,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const data = useSelector(selectPcbuilderItems);

  const dispatch = useDispatch();

  useEffect(() => {
    if (data.pcBuilderItems.length <= 0) {
      dispatch(initilizePcBuilder(pccategoriesData));
    }
  }, [pccategoriesData]);

  return (
    <div>
      <PcBuild />
    </div>
  );
};

pcBuilder.layout = CheckoutNavLayout;

export default pcBuilder;

export const getServerSideProps: GetServerSideProps = async () => {
  const [pccateGoriesRes] = await Promise.all([
    fetch(`${API_BASE_URL}/pc_builder-categories/`),
  ]);

  const pccategoriesData: CategoriesProps[] = await pccateGoriesRes.json();

  if (pccateGoriesRes.status !== 200) {
    return {
      notFound: true,
    };
  }

  return {
    props: { pccategoriesData }, // will be passed to the page component as props
  };
};
