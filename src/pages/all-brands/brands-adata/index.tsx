import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React, { useEffect } from "react";
import BrandsAdata from "@component/brands/BrandsAdata";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import { useDispatch } from "react-redux";
import { storeBrandProductList } from "@redux/reducers/brandReducer";
import { useAppSelector } from "@redux/hooks";
import { useRouter } from "next/router";

const Adata = ({
  brand,
 }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();
  const sortByPriceId = useAppSelector((state) => state.brand.sortByPrice);
  const sortById = useAppSelector((state) => state.brand.sortBy);
  const router = useRouter();
  var page = router.query.page;
  var id = router.query.id;

  const fetchFilteredPcBuilderItems = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/product-list-by-brand/${id}/20/?${sortByPriceId === "1" ? "&price_low_to_high=1" : ""}${
          sortByPriceId === "2" ? "&price_high_to_low=1" : ""
        }${sortById === "1" ? "&popularity=1" : ""}${
          sortById === "2" ? "&newest=1" : ""
        }&page=${page}`,
        { method: "GET" }
      );
      return response.json();
    } catch {
      console.log("error");
    }
  };

  useEffect(() => {
    if((sortById!==0 && sortById!==null) || (sortByPriceId!==0 && sortByPriceId!==null)) {
      fetchFilteredPcBuilderItems().then((data) => {
        dispatch(storeBrandProductList(data));
      }
      );
    }
    else{
      dispatch(storeBrandProductList(brand));
    }
  }, [sortById, sortByPriceId, brand]);

  // useEffect(() => {
  //   if (brand) {
  //     dispatch(storeBrandProductList(brand));
  //   }
  // }, [brand])
  return (
    <div>
      <BrandsAdata/>
    </div>
  );
};

Adata.layout = CheckoutNavLayout;

export default Adata;


export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id, page } = context.query;


  const [brandRes] = await Promise.all([
    fetch(`${API_BASE_URL}/product-list-by-brand/${id}/20/?page=${page}`),
  ]);
  const [brand] = await Promise.all([brandRes.json()]);
  return { props: { brand } };
};
