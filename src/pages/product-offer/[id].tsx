import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import OfferDetails from "@component/Offers/OfferDetails";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { API_BASE_URL } from "pages/api/hello";
 import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { storeOfferData } from "@redux/reducers/offerReducer";
const ProductOfferDetail = ({
 offer,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(storeOfferData(offer));
  }, [offer]);

  return (
    <div>
      <OfferDetails offer={offer}/>

    </div>
  );
};

ProductOfferDetail.layout = CheckoutNavLayout;

export default ProductOfferDetail;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = context.query.id;

  const [offerRes] = await Promise.all([
    fetch(`${API_BASE_URL}/offer-details/${id}/`),
  ]);
  const [offer] = await Promise.all([offerRes.json()]);
  return { props: { offer } };
};
