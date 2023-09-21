import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
import ProductOffers from "@component/Offers/ProductOffers";
import { GetServerSideProps, InferGetServerSidePropsType } from "next/types";
import { API_BASE_URL } from "pages/api/hello";
import React from "react";
import { OfferProps } from "@redux/types/apiProps";
const Offer = ({
  data,
}: 
InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <div>
      {data?.msg ? (<div style={{textAlign: "center", margin: "40px"}}>No offers available</div>) :
        <ProductOffers data={data} />
      }
    </div>
  );
};

Offer.layout = CheckoutNavLayout;

export default Offer;

export const getServerSideProps: GetServerSideProps = async () => {
  const [res] = await Promise.all([fetch(`${API_BASE_URL}/offers-list/`)]);

  const data: OfferProps = await res.json();

  return { props: { data } };
};




