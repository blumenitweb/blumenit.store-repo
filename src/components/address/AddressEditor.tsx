import Box from "@component/Box";
import Button from "@component/buttons/Button";
import { Card1 } from "@component/Card1";
import Grid from "@component/grid/Grid";
import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import Link from "next/link";
import { API_BASE_URL } from "pages/api/hello";
import React from "react";
import { useForm } from "react-hook-form";
import { useAppSelector } from "@redux/hooks";
import { ShippingAddressProps } from "@redux/types/apiProps";
import styled from "styled-components";
import DashboardLayout from "../layout/CustomerDashboardLayout";
import { useRouter } from "next/router";
import { toast } from "react-toastify";

const AddressEditor = () => {
  const router = useRouter();
  var addressDetails = JSON.parse(localStorage.getItem("addressDetails1"));
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  const onSubmit = (data: any) => {
    fetch(`${API_BASE_URL}/customer/address-update/${addressDetails?.id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(() => {
        toast("Address updated successfully", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        localStorage.removeItem("addressDetails1");

        setTimeout(() => router.push("/address"), 3000);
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
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingAddressProps>({
    defaultValues: {
      name: addressDetails?.name,
      address: addressDetails?.address,
      phone: addressDetails?.phone,
    },
  });

  return (
    <div>
      {/* <><ToastContainer containerId="a" draggable={false} /></> */}
      <DashboardPageHeader
        iconName="pin_filled"
        title="Add New Address"
        button={
          <Link href="/address">
            <Button color="primary" bg="primary.light" px="2rem">
              Back to Address
            </Button>
          </Link>
        }
      />

      <Card1>
        <form>
          <Box mb="30px">
            <Grid container horizontal_spacing={6} vertical_spacing={4}>
              <Grid item md={6} xs={12}>
                <Label>Full Name</Label>
                <AddressInput
                  {...register("name", {
                    required: {
                      value: true,
                      message: "Full Name is required",
                    },
                  })}
                />
                {errors?.name?.type && errors?.name?.type === "required" && (
                  <p
                    className="errorInput"
                    style={{
                      color: "#F85633",
                    }}
                  >
                    {errors?.name?.message}
                  </p>
                )}
              </Grid>
              <Grid item md={6} xs={12}>
                <Label>Address</Label>
                <AddressInput
                  {...register("address", {
                    required: {
                      value: true,
                      message: "Address is required",
                    },
                  })}
                />
                {errors?.address?.type &&
                  errors?.address?.type === "required" && (
                    <p
                      className="errorInput"
                      style={{
                        color: "#F85633",
                      }}
                    >
                      {errors?.address?.message}
                    </p>
                  )}
              </Grid>
              <Grid item md={6} xs={12}>
                <Label>Phone Number</Label>
                <AddressInput
                  {...register("phone", {
                    required: {
                      value: true,
                      message: "phone is required",
                    },
                  })}
                />
                {errors?.phone?.type && errors?.phone?.type === "required" && (
                  <p
                    className="errorInput"
                    style={{
                      color: "#F85633",
                    }}
                  >
                    {errors?.phone?.message}
                  </p>
                )}
              </Grid>
            </Grid>
          </Box>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            onClick={handleSubmit(onSubmit)}
          >
            Save Changes
          </Button>
        </form>
      </Card1>
    </div>
  );
};

AddressEditor.layout = DashboardLayout;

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
export const Label = styled.label`
  font-size: 13px;
  font-weight: bold;

  .required:after {
    color: #e32;
    content: " *";
    display: inline;
  }
`;

export default AddressEditor;
