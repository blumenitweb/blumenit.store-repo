import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import React, { useEffect } from "react";
import ProductOfferList from "@component/Offers/ProductOfferList";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@redux/hooks";
import { useRouter } from "next/router";
import { storeOfferData, storeOfferProductList } from "@redux/reducers/offerReducer";

const ProductOfferLists = ({
  offer,
  offerPro,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();
  const sortById = useAppSelector((state) => state.offer.sortById);
  const router = useRouter();
  var page = router.query.page;
  var id = router.query.id;

  const fetchFilteredPcBuilderItems = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/offer-products-list/${id}/20/?${sortById === "1" ? "&price_low_to_high=1" : ""}${
          sortById === "2" ? "&price_high_to_low=1" : ""
        }&page=${page}`,
        { method: "GET" }
      );
      return response.json();
    } catch {
      console.log("error");
    }
  };

  useEffect(() => {
    dispatch(storeOfferData(offer));
  }, [offer]);

  useEffect(() => {
    if((sortById!==0 && sortById!==null)) {
      fetchFilteredPcBuilderItems().then((data) => {
        dispatch(storeOfferProductList(data));
      }
      );
    }
    else{
      dispatch(storeOfferProductList(offerPro));
    }
  }, [sortById, offerPro]);


  return (
    <div>
      <ProductOfferList />
    </div>
  );
};

ProductOfferLists.layout = CheckoutNavLayout;

export default ProductOfferLists;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = context.query.id;
  const page = context.query.page;

  const [offerRes] = await Promise.all([
    fetch(`${API_BASE_URL}/offer-details/${id}/`),
  ]);
  const [offerProRes] = await Promise.all([
    fetch(`${API_BASE_URL}/offer-products-list/${id}/20/?page=${page}`),
  ]);
  const [offer] = await Promise.all([offerRes.json()]);
  const [offerPro] = await Promise.all([offerProRes.json()]);
  return { props: { offer, offerPro } };
};
