import NavbarLayout from "@component/layout/NavbarLayout";
import Icon from "@component/icon/Icon";
import { H4, Paragraph } from "@component/Typography";
import React, { useEffect } from "react";
// import TextField from "@component/text-field/TextField";
// import StyledSearchBox from "@component/search-box/SearchBoxStyle";
// import FlexBox from "@component/FlexBox";
// import { FaSearch } from "react-icons/fa";
import { TableBody } from "../../utils/compareStyling";
import { TableRow } from "../../utils/compareStyling";
import Typography from "@component/Typography";
import { TableButton } from "../../utils/compareStyling";
import Button from "@component/buttons/Button";
// import CompareInfo from "./CompareInfo";
// import CompareTableBody from "./CompareTableBody";
import {
  Title,
  Delete,
  DelPrice,
  Price,
  Header,
  Table,
  TableHeader,
  TableData,
  Head,
  Review
} from "../../utils/compareStyling";
import { compareState } from "@redux/reducers/productReducer";
import { useAppSelector } from "@redux/hooks";
import { useDispatch } from "react-redux";
import { removeFromCompare } from "@redux/reducers/productReducer";
import { changeCartAmount } from "@redux/reducers/cartReducer";
import { toast } from "react-toastify";
// import { RatingValue } from "@utils/data";
import { Rating } from "@mui/material";
import { API_BASE_URL } from "pages/api/hello";
import Spinner from "@component/Spinner";


const productCompare = () => {
  const dispatch = useDispatch()
  const CompareproductIdList = useAppSelector(compareState);
  const [CompareproductList, setCompareProductList] = React.useState<any>([])
  const [loading, setLoading] = React.useState<boolean>(false)

  const CompareProductListFetch = async () => {
    setLoading(true)
    const response = await fetch(
      `${API_BASE_URL}/product-list-for-compare/?product_ids=${CompareproductIdList.join(",")}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (response.status === 200) {
      setLoading(false)
      const data = await response.json()
      setCompareProductList(data)
    }
  }


  useEffect(() => {
    CompareProductListFetch()

  }, [CompareproductIdList])




  const handleCartAmountChange = (amount: number, item: any) => {
    const real_price = item?.offer_discount_price && item?.offer_discount_price_type === "percentage" || item?.offer_discount_price && item?.offer_discount_price_type === "%" ? (item.price - (item.price * item.offer_discount_price) / 100).toFixed(2) : item?.offer_discount_price && item?.offer_discount_price_type === "flat" ? (item.price - item.offer_discount_price) : item.price?.toFixed(2)
    try {
      dispatch(
        changeCartAmount({
          qty: amount,
          name: item.title,
          price: real_price,
          real_price: item?.offer_discount_id ? item?.price : null,
          imgUrl: item.thumbnail,
          id: item.id,
          vat: item?.vat && item?.vat,
          total_quantity: item.total_quantity ? item.total_quantity : item.quantity,
          product_warranty: null,
          offer_product: item?.offer_discount_id ? item?.offer_discount_id : null,
        })
      );
      toast(`Added to cart`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } catch (err) {
      console.log(err)
    }
  };

  // const CompareproductList = useAppSelector(compareState);
  const handleCompare = (product) => {
    dispatch(removeFromCompare(product));
  }

  const [expanded1, setExpanded1] = React.useState(false);
  const [expanded2, setExpanded2] = React.useState(false);
  const [expanded3, setExpanded3] = React.useState(false);


  return (
    <>
    {loading ? <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      
    }}
    > <Spinner /> </div> : (
    <div>
      {/* <ToastContainer containerId="aoo" draggable={false} /> */}
      {CompareproductList.length > 0 ? (
        <Header >
          <Table>
            <TableHeader>
              <tr>
                <th style={{ border: "1px solid #D5D4D4" }}>
                  <Head>
                    {/* <ClearButton>
                    <Icon
                      style={{
                        color: "#000000",
                        marginTop: "7px",
                        fontWeight: "800",
                      }}
                      variant="small"
                    >
                      delete
                    </Icon>
                    <span
                      style={{
                        paddingLeft: "12px",
                        marginTop: "8px",
                        fontSize: "16px",
                      }}
                    >
                      Clear All
                    </span>
                  </ClearButton> */}
                    <H4 fontSize={18} fontWeight={700} mt={3}>
                      Product Comparison
                    </H4>
                    <Paragraph fontWeight={500} fontSize={14} mt={3}>
                      Find and select products to see the differences and
                      similarities between them
                    </Paragraph>
                    {/* <H6 fontWeight="regular" fontSize={16} mr={5} mb={2} mt={5}>
                    Highlight
                  </H6>
                  <select
                    style={{
                      width: "80%",
                      height: "30px",
                      borderRadius: "6px",
                    }}
                    name="Choose"
                  >
                    <option value="1">None</option>
                    <option value="2">Similarities</option>
                    <option value="3">Differences</option>
                  </select> */}
                  </Head>
                </th>
                {CompareproductList.map((item) => (
                  <th style={{ border: "1px solid #D5D4D4"}} key={item?.title}>
                       <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center", // Center content vertically
            justifyContent: "center", // Center content horizontally
          }}
        >

<Head>
                      <img
                        style={{
                          width: "98%",
                          borderRadius: "8px",
                          height: "200px",
                          marginTop: "6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        src={item.thumbnail && item.thumbnail}
                        alt=""
                      />
                      <Title className="ellipsis-4-lines compare-product-title" title={item.title && item.title}>{item.title && item.title}</Title>
                      <Price>AED: {item?.offer_discount_price && item?.offer_discount_price_type === "percentage" || item?.offer_discount_price && item?.offer_discount_price_type === "%" ? (item.price - (item.price * item.offer_discount_price) / 100).toFixed(2) : item?.offer_discount_price && item?.offer_discount_price_type === "flat" ? (item.price - item.offer_discount_price) : item.price?.toFixed(2)}</Price>
                      <DelPrice>
                        {(item?.offer_discount_price && item?.offer_discount_price_type === "percentage" || item?.offer_discount_price && item?.offer_discount_price_type === "%" ? (item.price - (item.price * item.offer_discount_price) / 100).toFixed(2) : item?.offer_discount_price && item?.offer_discount_price_type === "flat" ? (item.price - item.offer_discount_price) : item.price?.toFixed(2)) == item.price ? null : <del>Was {item.price} AED</del>}
                        {/* <del>Was {item.price} AED</del> */}
                        <br />
                      </DelPrice>
                      <a>
                        <Delete>
                          <span>
                            {" "}
                            <Icon
                              style={{ color: "white" }}
                              variant="small"
                              onClick={() => handleCompare(item?.id)}
                            >
                              delete
                            </Icon>
                          </span>
                        </Delete>
                      </a>
                    </Head>


        </div>
                    
                  </th>
                ))}
              </tr>
            </TableHeader>
            <>
              <TableBody>
                {/* <TableRow style={{ height: "40px" }}>
                <TableData>Model</TableData>
                {CompareproductList.map((item) => (
                  <TableData>{item.model}</TableData>
                ))}
              </TableRow> */}

                <TableRow>
                  <TableData>Brand</TableData>
                  {CompareproductList.map((item) => (
                    <TableData>{item?.brand?.title} </TableData>
                  ))}
                </TableRow>
                <TableRow>
                  <TableData>Availability</TableData>
                    {CompareproductList.map((item) => {
                      const status = item?.availibility_upcoming_status
                          ? "Upcoming"
                          : item?.availibility_preorder_status
                              ? "Preorder"
                              : (item.total_quantity && item.total_quantity > 0) || (item.quantity && item.quantity > 0)
                                  ? "IN STOCK"
                                  : "OUT OF STOCK";

                      const statusClass =
                          status === "IN STOCK" ? "in-stock" :
                              status === "OUT OF STOCK" ? "out-of-stock" : "";

                      return (
                          <TableData className={statusClass}>
                            {status}
                          </TableData>
                      );
                    })}
                </TableRow>
                <TableRow>
                  <TableData>Rating</TableData>
                  {CompareproductList.map((item) => (
                    <>
                      <TableData>
                        {/* {RatingValue.map(() => (
                        <div
                          style={{
                            display: "inline-block",
                          }}
                        >
                          <Icon mr={1} mt={3} style={{ color: "#FFA62A" }} variant="small">
                            star
                          </Icon>
                        </div>
                      ))}
                      <br /> */}
                        {item.avg_rating && item.avg_rating > 0 ? (
                          <div>
                            <Rating

                              name="half-rating-read"
                              defaultValue={item.avg_rating}

                              precision={0.5}
                              readOnly
                            />

                          </div>


                        ) : (
                          <div>
                            <Rating
                              name="half-rating-read"
                              defaultValue={0}
                              precision={0.5}
                              readOnly
                            />


                          </div>
                        )}

                        <Review>Based On {item?.product_reviews && item?.product_reviews?.length} reviews</Review>
                      </TableData>

                    </>
                  ))}
                </TableRow>

              </TableBody>
            </>

            <Paragraph fontWeight={500} fontSize={14} mt={3}
              onClick={() => setExpanded1(!expanded1)}
              style={
                {
                  fontWeight: "bold",
                  textAlign: "center",
                  cursor: "pointer",
                  fontSize: "16px"
                }
              }
            >
              <div style={
                {
                  color: "rgb(35, 74, 155)",
                }
              }>
                Key Features
              </div>
            </Paragraph>
            {expanded1 && (
              <TableBody>
                <TableRow>

                  <TableData>
                    Key Feature
                  </TableData>

                  {CompareproductList.map((item) => (
                    <>
                      <TableData>
                        {item?.product_specification?.map((spec) => (
                          spec?.title_name === "Key Features" && (
                            spec?.specification_values.map((spe) => (
                              <>
                                <div style={{ width: "240px" }} >{spe.key}</div>
                                <div>{spe.value}</div>
                              </>
                            ))
                          )
                        ))}
                      </TableData>
                    </>
                  ))}

                </TableRow>
              </TableBody>
            )}
            {/* <Accordion >
            <AccordionHeader>
              <Paragraph color="#234A9B" fontSize={18}>
                Basic Information
              </Paragraph>
            </AccordionHeader>

            <TableBody>
              <TableRow style={{ height: "40px" }}>
                {CompareproductList.map((item) => (
                  <TableData>{item.short_description && item.short_description}</TableData>
                ))}
              </TableRow>

            </TableBody>

          </Accordion> */}
            <Paragraph fontWeight={500} fontSize={14} mt={3}
              onClick={() => setExpanded2(!expanded2)}
              style={
                {
                  fontWeight: "bold",
                  textAlign: "center",
                  cursor: "pointer",
                  fontSize: "16px"
                }
              }
            >
              <div style={
                {
                  color: "rgb(35, 74, 155)",
                }
              }>
                Basic Information
              </div>
            </Paragraph>
            {expanded2 && (
              <TableBody>
                <TableRow>


                  <TableData>
                    Basic Information
                  </TableData>
                  {CompareproductList.map((item) => (
                    <>
                      <TableData>
                        {item.short_description && item.short_description}
                      </TableData>
                    </>
                  ))}

                </TableRow>


              </TableBody>
            )}

            {/* <Accordion >
            <AccordionHeader>
              <Paragraph color="#234A9B" fontSize={18}>
                Specification
              </Paragraph>
            </AccordionHeader>

            <TableBody>
              {CompareproductList.map((item) => (
                <TableRow style={{ height: "40px" }}>
                  {item?.product_specification?.map((spec) => (
                    spec?.specification_values.map((spe, ind) => (
                      <>
                        <TableData style={{ width: "240px" }}>{spe.key}</TableData>
                        <TableData>{spe.value}</TableData>
                      </>
                    ))
                  ))}
                </TableRow>
              ))}
            </TableBody>

          </Accordion> */}
            <Paragraph fontWeight={500} fontSize={14} mt={3}
              onClick={() => setExpanded3(!expanded3)}
              style={
                {
                  fontWeight: "bold",
                  textAlign: "center",
                  cursor: "pointer",
                  fontSize: "16px"
                }
              }
            >
              <div style={
                {
                  color: "rgb(35, 74, 155)",
                }
              }>
                Specification
              </div>
            </Paragraph>
            {expanded3 && (
              <TableBody>
                <TableRow>

                  <TableData>
                    Specification
                  </TableData>
                  {CompareproductList.map((item) => (
                    <>
                      <TableData>
                        {item?.product_specification?.map((spec) => (
                          spec?.specification_values.map((spe) => (
                            <>
                              <div style={{ width: "240px" }}>{spe.key}</div>
                              <div>{spe.value}</div>
                            </>
                          ))
                        ))}
                      </TableData>
                    </>
                  ))}
                </TableRow>
              </TableBody>
            )}
            <TableBody>
              <TableRow>
                <Typography pt={5} mt={5}> </Typography>
                {CompareproductList.map((item) => {
                  const isOutOfStock =
                      item?.availibility_upcoming_status ||
                      item?.availibility_preorder_status ||
                      (!item?.total_quantity && !item?.quantity) ||
                      (item?.total_quantity <= 0 && item?.quantity <= 0);

                  return (
                      <TableButton key={item.id}>
                        <Button
                            style={{
                              width: "90%",
                              color: "white",
                              fontSize: "12px",
                              fontWeight: "500",
                              backgroundColor: isOutOfStock ? "#ccc" : "#4CAF50",
                              cursor: isOutOfStock ? "not-allowed" : "pointer",
                            }}
                            onClick={() => handleCartAmountChange(1, item)}
                            disabled={isOutOfStock}
                        >
                          {isOutOfStock ? "Out of Stock" : "Buy Now"}
                        </Button>
                      </TableButton>
                  );
                })}
              </TableRow>
            </TableBody>
          </Table>
        </Header>
      ) : (
        <div style={{ textAlign: "center", margin: "220px" }}>No Product Found</div>
      )}

    </div>
  )}
  </>
  );
};


productCompare.layout = NavbarLayout;

export default productCompare;
