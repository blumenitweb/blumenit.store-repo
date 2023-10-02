// import ProductIntro from "@component/products/ProductIntro";
// import { useAppContext } from "@context/app/AppContext";
// import { CartItem } from "@reducer/cartReducer";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import FlexBox from "@component/FlexBox";
import Box from "../Box";
import Card, { CardProps } from "../Card";
import { Chip } from "../Chip";
import Icon from "../icon/Icon";
import Modal from "../modal/Modal";
import { StyledProductCard1 } from "./ProductCardStyle";
import styled, { CSSProperties } from "styled-components";
import { useDispatch } from "react-redux";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import { removeFromWishlist } from "@redux/reducers/productReducer";
// import { removeFromWishlist } from "@redux/reducers/productReducer";
import { toast } from "react-toastify";
// import { changeCartAmount } from "@redux/reducers/cartReducer";
// import { useDispatch } from "react-redux";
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
const WishlistCard = (item) => {
    const [open, setOpen] = useState(false);

    const toggleDialog = useCallback(() => {
        setOpen((open) => !open);
    }, []);
    const dispatch = useDispatch();
    const handleDeleteWish = (product) => {
        dispatch(removeFromWishlist({
            ...product,
        }));
        toast(`Product removed from wishlist`, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    }
    const real_price = item?.discount_amount && item?.discount_type === "percentage" || item?.discount_amount && item?.discount_type === "%" ? (item.price - (item.price * item.discount_amount) / 100).toFixed(2) : item?.discount_amount && item?.discount_type === "flat" ? (item.price - item.discount_amount) : item.price?.toFixed(2)

    const handleCartAmountChange = (amount) => {
        try {
            dispatch(changeCartAmount({
                name: item?.name,
                qty: amount,
                price: real_price,
                offer_product: item?.offer_product ? item?.offer_product : null,
                real_price: item?.offer_product ? item?.price : null,
                imgUrl: item?.imgUrl,
                vat: item?.vat && item?.vat,
                id: item?.id,
                total_quantity: item?.total_quantity ? item?.total_quantity : item?.quantity ? item?.quantity : null,
                product_warranty: null,
            },));
            toast(`Added to cart`, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        } catch (err) {
            console.log("err", err)
        }
    }



    // const handleCompare = () => {
    //     dispatch(addToCompare({
    //         price: item.price,
    //         name: item.name,
    //         imgUrl: item.imgUrl,
    //         id: item.id,
    //         brand: item.brand,
    //         model: "null",
    //         availability: item.total_quantity,
    //     },));
    //     toast(`Added to compare`, {
    //         position: "top-right",
    //         autoClose: 5000,
    //         hideProgressBar: false,
    //         closeOnClick: true,
    //         pauseOnHover: true,
    //         draggable: true,
    //         progress: undefined,
    //     });
    // }



    return (
        <StyledProductCard1>
            <Card>

                
            <Pheader>
                            {item?.is_new && (
                                <Chip
                                    position="absolute"
                                    bg="#3BB77E"
                                    color="primary.text"
                                    fontSize="10px"
                                    fontWeight="600"
                                    p="5px 10px"
                                    top="0px"
                                >
                                    New
                                </Chip>
                            )}
                            {!!item.discount_amount && (
                                <Chip
                                    position="absolute"
                                    bg="#FF541F"
                                    color="primary.text"
                                    fontSize="10px"
                                    fontWeight="600"
                                    p="5px 10px"
                                    top="0px"
                                >
                                    {item.discount_type === "flat" && (
                                        item.discount_type
                                    )} {item.discount_amount} {item.discount_type !== "flat" && ("%")} Off
                                </Chip>
                            )}
                        </Pheader>
                <div className="image-holder">

                    <FlexBox mr={2} mt={4} className="extra-icons">

                        <Icon mt={2} ml={2}
                        style={{cursor:"pointer"}}
                            className="favorite-icon" size="15px" variant="small"
                            onClick={() => handleDeleteWish(item)}
                        >
                            close-line-icon

                        </Icon>
                        {/* <Icon mt={3} className="favorite-icon" size="30px" variant="small"
                            onClick={() => handleCompare()}
                        >
                            compare
                        </Icon> */}

                    </FlexBox>

                </div>

                <FlexBox
                    style={{
                        backgroundImage: `url(${item.thumbnail ? item.thumbnail : item.imgUrl})`,
                        backgroundRepeat: "no-repeat",
                        borderRadius: "6px",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        margin: "10px",
                        maxHeight:"225px",

                    }}
                >
                    <HeadLine>
 

                    </HeadLine>
                </FlexBox>
            </Card>
            <div>
                <div>
                    <div>
                        <Pwrapper>
                            <Link href={`/product/${item.id}?slug=${item.slug}`}>
                                <a>
                                    <Ptitle>{item.name}</Ptitle>
                                </a>
                            </Link>
                        </Pwrapper>

                        {/* <Rating value={rating || 0} outof={5} color="warn" readonly /> */}

                        <Wrapper>
                            <PriceColor>
                                AED{" "}
                                <PriceBold>
                                    {(real_price)}
                                </PriceBold>
                            </PriceColor>
                            {!!item.price ? (
                                <SubPrice>
                                    {real_price === item.price?.toFixed(2) ? (
                                        <p> &nbsp; </p>
                                    ) : (
                                        <del>AED {item.price?.toFixed(2)}</del>
                                    )}

                                </SubPrice>
                            ) : (
                                <SubPrice>
                                    <p> &nbsp; </p>
                                </SubPrice>
                            )}
                        </Wrapper>
                        <AddtoCart>

                        <AddButton onClick={() => handleCartAmountChange(1)} 
              disabled={item?.total_quantity <= 0 || item?.availibility_upcoming_status
              
              }>
                { 
                item?.availibility_upcoming_status?
                <div style={{color:"#1cab8f"}}>Upcoming</div>
                :item?.total_quantity <= 0 ? (<div style={{
                  color: "red"
                }}>Out of Stock</div>) : "Add to Cart"
                }
              </AddButton>
                            {/* <AddButton
                                onClick={() => handleCartAmountChange(1)}
                            >Add to Cart</AddButton> */}
                            {/* <AddButton>Add To Card</AddButton> */}
                        </AddtoCart>
                    </div>
                </div>
            </div>

            <Modal open={open} onClose={toggleDialog}>
                <Card p="1rem" position="relative">
                    {/* <ProductIntro imgUrl={[item.imgUrl]} title={item.name} price={item.price} id={item.id} /> */}
                    <Box
                        position="absolute"
                        top="0.75rem"
                        right="0.75rem"
                        cursor="pointer"
                    >
                        <Icon
                            className="close"
                            color="primary"
                            variant="small"
                            onClick={toggleDialog}
                        >
                            close
                        </Icon>
                    </Box>
                </Card>
            </Modal>
        </StyledProductCard1>
    );
};

WishlistCard.defaultProps = {
    id: "324321",
    title:
        "lLExar 512gb Micro Sd Card.<br />(32Gb/56gb/128gb)SDXC/SDHC Flash Memory Card",
    imgUrl: "/assets/images/products/macbook.png",
    off: 50,
    price: 450,
    rating: 0,
};

export const Wrapper = styled.div`
  text-align: center;
  line-height: 1;
`;
export const PriceBold = styled.span`
  font-weight: bold;
  font-size:18px;
`;
export const SubPrice = styled.p`
  color: #bdbdbd;
  font-size: 12px;
`;

export const PriceColor = styled.p`
  color: #f26623;
`;

export const AddtoCart = styled.div`
  margin: 0px 10px 0px 10px;
`;

export const AddButton = styled.button`
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
  border: none;
  color: #3648b8;
  background: #e2e5ec;
  hover-effect: true;
  cursor: pointer;
`;

export const Pwrapper = styled.div`
  border-bottom: 1px solid lightgray;
  border-top: 2px solid lightgray;
`;

export const Ptitle = styled.h3`
  margin: 8px 12px 8px 12px;
  font-size: 12px;
  height: 60px;
  font-family:"Montserrat";
`;

export const Pheader = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const HeadLine = styled.div`
  color: white;
  height: 30vh;
  width: 100%;
`;

export default WishlistCard;
