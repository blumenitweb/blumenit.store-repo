// import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import Button from "../buttons/Button";
import { Card1, Card2 } from "../Card1";
import CheckBox from "../CheckBox";
import Grid from "../grid/Grid";
import styled from "styled-components";
import { Paragraph } from "@component/Typography";
import FlexBox from "@component/FlexBox";
import { useForm, SubmitHandler } from "react-hook-form";
import { ShippingAddressProps } from "@redux/types/apiProps";
import { useAppSelector } from "@redux/hooks";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import Link from "next/link";
import { selectCart } from "@redux/reducers/cartReducer";
import { useRouter } from "next/router";
import axios from "axios";

const CheckoutForm = ({
  lastAddress,
}: {
  lastAddress: ShippingAddressProps;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingAddressProps>();

  const [addressState, setAddressState] = useState("");
  const [addressCity, setAddressCity] = useState("");
  const [Addshipping_cost, setAddshipping_cost] = useState(0);
  const [Editshipping_cost, setEditshipping_cost] = useState(
    lastAddress?.shipping_cost
  );
  const [addshipping_class, setAddshipping_class] = useState(0);
  const [editshipping_class, setEditshipping_class] = useState(
    lastAddress?.shipping_class
  );
  const [editState, setEditState] = useState(lastAddress?.state);
  const [editCity, setEditCity] = useState(lastAddress?.city);
  const [isDisabled, setIsDisabled] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [cityList, setCityList] = useState([]);

  const [stateValueValidation, setStateValueValidation] = useState(false);

  const fetchCities = (e: any) => {
    axios
      .get(`${API_BASE_URL}/shipping-class-data/${e}`)

      .then((response) => {
        setCityList(response?.data);
      })
      .catch((error) => {
        setCityList([]);
        console.log(error);
        // Handle the error
      });
  };

  function getCountryData() {
    axios
      .get("https://apis.blumenit.com/api/customer/shipping-country-list-all/")
      .then((response) => {
        setCountryList(response?.data);
      })
      .catch((error) => {
        console.log(error);
        // Handle the error
      });
  }

  useEffect(() => {
    getCountryData();
  }, []);

  const cartList = useAppSelector(selectCart);

  const router = useRouter();

  useEffect(() => {
    if (cartList.length === 0) {
      router.push("/");
    }
  }, [cartList, router]);

  const setStatesetCityHandler = (e: any) => {
    {
      cityList?.map((item: any) => {
        if (item.id == e.target.value) {
          setAddressState(item.shipping_state_name);
          setAddressCity(item.shipping_city_name);
          setAddshipping_cost(item.delivery_charge);
          setAddshipping_class(item.id);
        }
      });
    }
  };

  const setStatesetCityEditHandler = (e: any) => {
    {
      cityList?.map((item: any) => {
        if (item.id == e.target.value) {
          setEditState(item.shipping_state_name);
          setEditCity(item.shipping_city_name);
          setEditshipping_cost(item.delivery_charge);
          setEditshipping_class(item.id);
        }
      });
    }
  };

  const [addAddress, setAddAddress] = useState(false);
  const [editAddress, setEditAddress] = useState(false);
  // const router = useRouter();
  const [showResults, setShowResults] = useState(false);
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  var [, setOrderAddress] = useState<ShippingAddressProps>({});

  const onSubmit: SubmitHandler<ShippingAddressProps> = async (data) => {
    var form = {
      name: data.name,
      address: data.address,
      phone: data.phone,
      zip_code: data.zip_code,
      country: data.country,
      city: addressCity,
      state: addressState,
      shipping_class: addshipping_class,
      shipping_cost: Addshipping_cost,
    };
    if (!addressState) {
      setStateValueValidation(true);
    }

    var editform = {
      name: data.name,
      address: data.address,
      phone: data.phone,
      zip_code: data.zip_code,
      country: data.country,
      city: editCity,
      state: editState,
      shipping_class: editshipping_class,
      shipping_cost: Editshipping_cost,
    };
    if (addAddress && addressState) {
      setIsDisabled(true);
      setTimeout(() => {
        setIsDisabled(false);
      }, 5000);
      fetch(`${API_BASE_URL}/create-delivery-address/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      })
        .then((res) => res.json())
        .then((_) => {
          window.location.reload();
          toast("New address create Successful", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setAddAddress(false);
        })
        .catch((err) => {
          console.log(err);
          toast("New address create Failed", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        });
    } else if (editAddress) {
      if (!editState || !editCity) {
        toast.error("Please select state and city");
        return;
      }
      fetch(`${API_BASE_URL}/update-delivery-address/${lastAddress?.id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editform),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
          window.location.reload();
          toast("Address update Successful", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setEditAddress(false);
        })
        .catch((err) => {
          console.log(err);
          toast("Address update Failed", {
            style: {
              color: "#F85633",
            },
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        });
    }
  };

  useEffect(() => {
    if (lastAddress && !showResults) {
      setOrderAddress({
        ...lastAddress,
      });
      localStorage.setItem("orderAddress", JSON.stringify(lastAddress));
    } else {
      setOrderAddress({});
      localStorage.setItem("orderAddress", JSON.stringify({}));
    }
  }, [lastAddress, showResults]);

  return (
    <div>
      <>
        <Card2 mb={3}>
          <p style={{ color: "#939393" }}>
            01. Signed in with email address:{" "}
            <span style={{ color: "#666666" }}>{userInfo?.email}</span> <br />
            {/* <a href="/login" style={{ color: "#127DC6" }} > (Already Registered?)</a> */}
          </p>
        </Card2>

        <form>
          <Card1 mb="2rem">
            <Headline>
              <Paragraph color="#127DC6">
                02. Where do you want us to deliver? Please Fillup
              </Paragraph>
              <Checkboxed>
                <CheckBox onClick={() => setShowResults(!showResults)} />
                {/* <CheckBox  onClick={()=>setShowResults(true)} 
                  /> */}
                No, I want to pickup
              </Checkboxed>
            </Headline>
            {showResults ? (
              <h1></h1>
            ) : (
              <>
                {addAddress === true ? (
                  <div>
                    <Button
                      style={{
                        color: "white",
                        backgroundColor: "#127DC6",
                        border: "none",
                        borderRadius: "5px",
                        padding: "10px 20px",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                        marginTop: "10px",
                        outline: "none",
                        width: "5%",
                        objectPosition: "start",
                      }}
                      backgroundColor="#127DC6"
                      variant="contained"
                      type="submit"
                      fullwidth
                      onClick={() => setAddAddress(!addAddress)}
                    >
                      Back
                    </Button>
                    <Grid container spacing={7}>
                      <Grid item sm={6} lg={7} xs={12}>
                        <Label>Full Name</Label>
                        <AddressInput
                          {...register("name", {
                            required: {
                              value: showResults ? false : true,
                              message: "Full Name is required",
                            },
                          })}
                        />
                        {errors.name?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {errors.name.message}
                          </p>
                        )}
                      </Grid>
                      <Grid item lg={5} sm={6} xs={12}>
                        <Label>Phone Number</Label>
                        <FlexBox>
                          <AddressInput
                            {...register("phone", {
                              required: {
                                value: showResults ? false : true,
                                message: "phone is required",
                              },
                            })}
                          />
                        </FlexBox>
                        {errors.phone?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {errors.phone.message}
                          </p>
                        )}
                      </Grid>
                    </Grid>

                    <Grid container spacing={7}>
                      <Grid item sm={6} lg={7} xs={12}>
                        <Label>Address</Label>

                        <AddressInput
                          {...register("address", {
                            required: {
                              value: showResults ? false : true,
                              message: "Address is required",
                            },
                          })}
                        />
                        {errors.address?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {errors.address.message}
                          </p>
                        )}
                      </Grid>
                      <Grid item sm={6} lg={5} xs={12}>
                        <Label>Postal Code /Zip</Label>

                        <AddressInput
                          {...register("zip_code", {
                            required: {
                              value: showResults ? false : true,
                              message: "Zip code is required",
                            },
                          })}
                        />
                        {errors.zip_code?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {" "}
                            {errors.zip_code.message}
                          </p>
                        )}
                      </Grid>
                    </Grid>

                    <Grid container spacing={7}>
                      <Grid item sm={6} lg={7} xs={12}>
                        <Label>Country</Label>

                        <select
                          style={{
                            width: "100%",
                            height: "40.5px",
                            border: "1px solid #e5e5e5",
                            borderRadius: "5px",
                            padding: "0 10px",
                            fontSize: "14px",
                            color: "#666666",
                            outline: "none",
                          }}
                          {...register("country", {
                            required: {
                              value: showResults ? false : true,
                              message: "Country is required",
                            },
                          })}
                          onChange={(e) => {
                            fetchCities(e.target.value);
                          }}
                        >
                          <option value="">Select Country</option>
                          {countryList.map((country) => (
                            <option key={country?.code} value={country?.id}>
                              {country?.title}
                            </option>
                          ))}
                        </select>
                        {errors.zip_code?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {" "}
                            {errors?.country?.message}
                          </p>
                        )}
                      </Grid>
                      <Grid item sm={6} lg={5} xs={12}>
                        <Label className="required">State & City</Label>
                        <select
                          style={{
                            width: "100%",
                            height: "40.5px",
                            border: "1px solid #e5e5e5",
                            borderRadius: "5px",
                            padding: "0 10px",
                            fontSize: "14px",
                            color: "#666666",
                            outline: "none",
                          }}
                          // {...register("state_city_concate", {
                          //   required: {
                          //     value: showResults ? false : true,
                          //     message: "State & City is required",
                          //   },
                          // })}
                          onClick={(e) => {
                            setStatesetCityHandler(e);
                          }}
                          required
                        >
                          <option value="">Select State & city</option>
                          {cityList?.map((country) => (
                            <option
                              key={country.state_city_concate}
                              value={country.id}
                            >
                              {country.state_city_concate}
                            </option>
                          ))}
                        </select>
                        {stateValueValidation &&
                          addressState === "" &&
                          addressCity === "" && (
                            <p
                              className="errorInput"
                              style={{
                                color: "#F85633",
                              }}
                            >
                              State & City is required{" "}
                            </p>
                          )}
                      </Grid>
                      <Grid item sm={6} lg={9} xs={12}>
                        <></>
                      </Grid>
                      <Grid item sm={6} lg={3} xs={12}>
                        {/* <Label>City</Label>
                        <select
                          style={{
                            width: "100%",
                            height: "40.5px",
                            border: "1px solid #e5e5e5",
                            borderRadius: "5px",
                            padding: "0 10px",
                            fontSize: "14px",
                            color: "#666666",
                            outline: "none",
                          }}
                          {...register("city", {
                            required: {
                              value: showResults ? false : true,
                              message: "City is required",
                            },
                          })}
                        >
                          <option value="">Select City</option>
                          {cityList.map((country) => (
                            <option key={country.value} value={country.value}>
                              {country.label}
                            </option>
                          ))}
                        </select>
                        {errors.city?.type === "required" && (
                          <p className="errorInput"> {errors.city.message}</p>
                        )} */}
                        <Button
                          style={{
                            color: "white",
                            backgroundColor: "#127DC6",
                            border: "none",
                            borderRadius: "5px",
                            padding: "10px 20px",
                            fontSize: "14px",
                            fontWeight: "600",
                            cursor: "pointer",
                            marginTop: "10px",
                            outline: "none",
                            width: "50%",
                            objectPosition: "left",
                          }}
                          backgroundColor="#127DC6"
                          variant="contained"
                          type="submit"
                          fullwidth
                          disabled={isDisabled}
                          onClick={handleSubmit(onSubmit)}
                        >
                          CREATE
                        </Button>
                      </Grid>
                    </Grid>
                  </div>
                ) : editAddress === true ? (
                  <div>
                    <Button
                      style={{
                        color: "white",
                        backgroundColor: "#127DC6",
                        border: "none",
                        borderRadius: "5px",
                        padding: "10px 20px",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                        marginTop: "10px",
                        outline: "none",
                        width: "5%",
                        objectPosition: "start",
                      }}
                      backgroundColor="#127DC6"
                      variant="contained"
                      type="submit"
                      fullwidth
                      onClick={() => setAddAddress(!addAddress)}
                    >
                      Back
                    </Button>
                    <Grid container spacing={7}>
                      <Grid item sm={6} lg={7} xs={12}>
                        <Label>Full Name</Label>
                        <AddressInput
                          defaultValue={lastAddress.name}
                          {...register("name", {
                            required: {
                              value: showResults && addAddress ? false : true,
                              message: "Full Name is required",
                            },
                          })}
                        />
                        {errors.name?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {errors.name.message}
                          </p>
                        )}
                      </Grid>
                      <Grid item lg={5} sm={6} xs={12}>
                        <Label>Phone Number</Label>
                        <FlexBox>
                          <AddressInput
                            defaultValue={lastAddress.phone}
                            {...register("phone", {
                              required: {
                                value: showResults && addAddress ? false : true,
                                message: "phone is required",
                              },
                            })}
                          />
                        </FlexBox>
                        {errors.phone?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {errors.phone.message}
                          </p>
                        )}
                      </Grid>
                    </Grid>

                    <Grid container spacing={7}>
                      <Grid item sm={6} lg={7} xs={12}>
                        <Label>Address</Label>

                        <AddressInput
                          defaultValue={lastAddress.address}
                          {...register("address", {
                            required: {
                              value: showResults && addAddress ? false : true,
                              message: "Address is required",
                            },
                          })}
                        />
                        {errors.address?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {errors.address.message}
                          </p>
                        )}
                      </Grid>
                      <Grid item sm={6} lg={5} xs={12}>
                        <Label>Postal Code /Zip</Label>

                        <AddressInput
                          defaultValue={lastAddress.zip_code}
                          {...register("zip_code", {
                            required: {
                              value: showResults && addAddress ? false : true,
                              message: "Zip code is required",
                            },
                          })}
                        />
                        {errors.zip_code?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {" "}
                            {errors.zip_code.message}
                          </p>
                        )}
                      </Grid>
                    </Grid>

                    <Grid container spacing={7}>
                      <Grid item sm={6} lg={7} xs={12}>
                        <Label>Country</Label>

                        <select
                          style={{
                            width: "100%",
                            height: "40.5px",
                            border: "1px solid #e5e5e5",
                            borderRadius: "5px",
                            padding: "0 10px",
                            fontSize: "14px",
                            color: "#666666",
                            outline: "none",
                          }}
                          defaultValue={lastAddress.country}
                          {...register("country", {
                            required: {
                              value: showResults && addAddress ? false : true,
                              message: "Country is required",
                            },
                          })}
                          onChange={(e) => {
                            fetchCities(e.target.value);
                          }}
                        >
                          <option value="">Select Country</option>
                          {countryList.map((country) => (
                            <option key={country?.code} value={country?.id}>
                              {country?.title}
                            </option>
                          ))}
                        </select>
                        {errors.zip_code?.type === "required" && (
                          <p
                            className="errorInput"
                            style={{
                              color: "#F85633",
                            }}
                          >
                            {" "}
                            {errors.country.message}
                          </p>
                        )}
                      </Grid>
                      <Grid item sm={6} lg={5} xs={12}>
                        <Label className="required">State & City</Label>
                        <select
                          defaultValue={
                            lastAddress?.shipping_class &&
                            lastAddress?.shipping_class
                          }
                          style={{
                            width: "100%",
                            height: "40.5px",
                            border: "1px solid #e5e5e5",
                            borderRadius: "5px",
                            padding: "0 10px",
                            fontSize: "14px",
                            color: "#666666",
                            outline: "none",
                          }}
                          // {...register("state", {
                          //   required: {
                          //     value: showResults && addAddress ? false : true,
                          //     message: "State is required",
                          //   },
                          // })}
                          onClick={(e) => {
                            setStatesetCityEditHandler(e);
                          }}
                        >
                          {cityList?.map((country) => (
                            <option
                              key={country.state_city_concate}
                              value={country.id}
                            >
                              {country.state_city_concate}
                            </option>
                          ))}
                        </select>
                      </Grid>
                      <Grid item sm={6} lg={9} xs={12}>
                        <></>
                      </Grid>
                      <Grid item sm={6} lg={3} xs={12}>
                        <Button
                          style={{
                            color: "white",
                            backgroundColor: "#127DC6",
                            border: "none",
                            borderRadius: "5px",
                            padding: "10px 20px",
                            fontSize: "14px",
                            fontWeight: "600",
                            cursor: "pointer",
                            marginTop: "10px",
                            outline: "none",
                            width: "50%",
                            objectPosition: "start",
                          }}
                          backgroundColor="#127DC6"
                          variant="contained"
                          type="submit"
                          fullwidth
                          onClick={handleSubmit(onSubmit)}
                        >
                          SAVE
                        </Button>
                      </Grid>
                    </Grid>
                  </div>
                ) : (
                  <>
                    <div
                      style={{
                        marginBottom: "10px",
                        marginTop: "30px",
                        lineHeight: "30px",
                      }}
                    >
                      <Div>
                        <Paragraph>
                          {lastAddress?.name && lastAddress?.name}
                        </Paragraph>
                        <Paragraph style={{ lineHeight: "15px" }}>
                          {lastAddress?.address && lastAddress?.address}
                        </Paragraph>
                        <Paragraph>
                          {lastAddress?.phone && lastAddress?.phone}
                        </Paragraph>
                        {/* <Paragraph>{lastAddress?.zip_code}</Paragraph>
                        <Paragraph>{lastAddress?.city}</Paragraph>
                        <Paragraph>{lastAddress?.state}</Paragraph>
                        <Paragraph>{lastAddress?.country}</Paragraph> */}
                      </Div>
                      <ActionButton>
                        <a
                          style={{
                            color: "#127DC6",
                            paddingRight: "10px",
                            borderRight: "1px solid black",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            setEditAddress(!editAddress);
                            if (lastAddress?.country) {
                              fetchCities(lastAddress?.country);
                            }
                          }}
                        >
                          Edit
                        </a>
                        <a
                          style={{
                            color: "#127DC6",
                            paddingLeft: "10px",
                            cursor: "pointer",
                          }}
                          onClick={() => setAddAddress(!addAddress)}
                        >
                          Add
                        </a>
                      </ActionButton>
                    </div>
                    <h1
                      style={{
                        marginBottom: "2.5rem",
                      }}
                    ></h1>
                  </>
                )}
              </>
            )}
          </Card1>
          <ContButton>
            {/* <Link href={!cartList? "/payment" : "/checkout "}> */}
            <Link href={"/payment"}>
              <Button
                style={{ color: "white" }}
                backgroundColor="#127DC6"
                variant="contained"
                type="submit"
                fullwidth
              >
                CONTINUE
              </Button>
            </Link>
          </ContButton>
        </form>
      </>
    </div>
  );
};

export const Headline = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
`;
export const Checkboxed = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const Label = styled.label`
  font-size: 13px;
  font-weight: bold;

  .required:after {
    color: #e32;
    content: " *";
    display: inline;
  }
`;
export const ContButton = styled.div`
  float: right;
  margin-top: 20px;
  text-transform: uppercase;
`;
// .signupInput{
//   border-radius: 55px;

//   border: 1px solid #e5e5e5;
//   padding: 8px 12px;
//   margin-bottom: 20px;
//   width: 100%;
//   height: 45px;
//   outline: none;
// }
// .signupInput:focus{
//   border-color: #F73F00;
// }
export const AddressInput = styled.input`
  border-radius: 5px;
  border: 1px solid #dae1e7;
  padding: 8px 12px;
  margin-bottom: 1 rem;
  width: 100%;
  height: 40.5px;
  outline: none;
  &:focus {
    border-color: #f73f00;
  }
`;
export const ActionButton = styled.div`
  float: right;
  margin-bottom: 20px;
  margin-top: 30px;
`;
export const Div = styled.div`
  margin-left: 25px;
  font-size: 12px;
  font-weight: regular;
`;
export const PaymentOption = styled.div`
  border: 1px solid lightgray;
  margin-bottom: 10px;
`;

export default CheckoutForm;
