// import { useAppContext } from "@context/app/AppContext";
// import { CartItem } from "@reducer/cartReducer";
// import Image from "next/image";
// import Link from "next/link";
import React from "react";
import { CSSProperties } from "styled-components";
import { CardProps } from "../Card";

export interface ProductCard1Props extends CardProps {
  className?: string;
  style?: CSSProperties;
  imgUrl?: string;
  title?: string;
  price?: number;
  off?: number;
  rating?: number;
  id?: string | number;
  // className?: string;
  // style?: CSSProperties;
  // imgUrl: string;
  // title: string;
  // price: number;
  // off: number;
  // rating?: number;
  // subcategories?: Array<{
  //   title: string;
  //   url: string;
  // }>;
}

const AllBrand1: React.FC<ProductCard1Props> = ({
  // id,
  imgUrl,
  title,
  //   price,
  //   off,
  //   rating,
  //   ...props
}) => {
  //   const [open, setOpen] = useState(false);

  //   const { state, dispatch } = useAppContext();
  //   const cartItem: CartItem = state.cart.cartList.find((item) => item.id === id);

  //   const toggleDialog = useCallback(() => {
  //     setOpen((open) => !open);
  //   }, []);

  //   const handleCartAmountChange = useCallback(
  //     (amount) => () => {
  //       dispatch({
  //         type: "CHANGE_CART_AMOUNT",
  //         payload: {
  //           name: title,
  //           qty: amount,
  //           price,
  //           imgUrl,
  //           id,
  //         },
  //       });
  //     },
  //     []
  //   );

  return (
    <div style={{marginLeft:"25%",marginRight:"25%"}}>
      <div className="image-holder">
        {/* <Link href={`/brands/${id}`}> */}
          {/* <a> */}
            <img
            style={{marginTop:"10px"}}
               className="style"
              src={imgUrl}
              alt={title}
              width="100%"
              height="100px"
            />
          {/* </a> */}
        {/* </Link> */}
      </div>
    </div>
  );
};

AllBrand1.defaultProps = {
  id: "324321",
  imgUrl: "/assets/images/products/macbook.png",
};

export default AllBrand1;
