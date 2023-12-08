import React from "react";
import Container from "@component/Container";
import Typography, { H1, Paragraph } from "@component/Typography";
import FlexBox from "@component/FlexBox";
import Grid from "@component/grid/Grid";
import { Label } from "@component/corporate/Corporate";
import Button from "@component/buttons/Button";
import styled from "styled-components";
import { SubmitHandler, useForm } from "react-hook-form";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import { useRouter } from "next/dist/client/router";

const Quote: React.FC = () => {
  const Router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>();

  const onSubmit: SubmitHandler<any> = async (data) => {
    const request = fetch(`${API_BASE_URL}/request-quote/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const response = await request;
    if (response.status === 201) {
      toast.success("Request sent successfully");
      setTimeout(() => {
        Router.push("/contact-us");
      }, 2000);
    } else {
      toast.error("Request sent failed");
    }
  };

  return (
    <Container>
      <FlexBox style={{ display: "flex", justifyContent: "center" }}>
        <Typography>
          <H1 fontWeight="bold">Request Quote</H1>
          <Paragraph
            style={{ borderBottom: "3px solid #039644", width: "150%" }}
          ></Paragraph>
        </Typography>
      </FlexBox>
      <form>
        <Quotes>
          <Grid container spacing={7}>
            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>
                Name : <span style={{ color: "red" }}>*</span>
              </Label>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <AddressInput
                placeholder="Name"
                {...register("name", {
                  required: {
                    value: true,
                    message: "Name is required",
                  },
                })}
              />
              {errors.name && (
                <span style={{ color: "red" }}>Name is required</span>
              )}
            </Grid>

            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>
                E-mail : <span style={{ color: "red" }}>*</span>
              </Label>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <AddressInput
                placeholder="E-mail"
                {...register("email", {
                  required: {
                    value: true,
                    message: "Email is required",
                  },
                })}
              />
              {errors.email && (
                <span style={{ color: "red" }}>Email is required</span>
              )}
            </Grid>

            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>
                Phone Number : <span style={{ color: "red" }}>*</span>
              </Label>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <AddressInput
                placeholder="Phone Number"
                {...register("phone", {
                  required: {
                    value: true,
                    message: "Phone is required",
                  },
                })}
              />
              {errors.phone && (
                <span style={{ color: "red" }}>Phone is required</span>
              )}
            </Grid>

            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>
                Company : <span style={{ color: "red" }}>*</span>
              </Label>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <AddressInput
                placeholder="Company Name"
                {...register("company_name", {
                  required: {
                    value: true,
                    message: "Company name is required",
                  },
                })}
              />
              {errors.company_name && (
                <span style={{ color: "red" }}>Company name is required</span>
              )}
            </Grid>

            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>Address :</Label>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <AddressInput
                placeholder="Address"
                {...register("address", {
                  required: {
                    value: true,
                    message: "Address is required",
                  },
                })}
              />
              {errors.address && (
                <span style={{ color: "red" }}>Address is required</span>
              )}
            </Grid>

            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>Website :</Label>
              <Paragraph>(if available)</Paragraph>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <AddressInput placeholder="Website" {...register("website")} />
            </Grid>

            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>Services :</Label>
              <Paragraph>(You require)</Paragraph>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <FlexBox>
                <input
                  style={{
                    marginTop: "15px",
                  }}
                  value="Wholesale Business Plan"
                  type="radio"
                  {...register("services", {
                    required: {
                      value: true,
                      message: "Service is required",
                    },
                  })}
                />
                <Paragraph mx={2} mt="13px">
                  Wholesale Business Plan
                </Paragraph>
              </FlexBox>

              <FlexBox>
                <input
                  style={{
                    marginTop: "15px",
                  }}
                  value="Retail Business Plan"
                  type="radio"
                  {...register("services", {
                    required: {
                      value: true,
                      message: "Service is required",
                    },
                  })}
                />
                <Paragraph mx={2} mt="13px">
                  Retail Business Plan
                </Paragraph>
              </FlexBox>
              <FlexBox>
                <input
                  style={{
                    marginTop: "15px",
                  }}
                  value="Reseller Business Plan"
                  type="radio"
                  {...register("services", {
                    required: {
                      value: true,
                      message: "Service is required",
                    },
                  })}
                />
                <Paragraph mx={2} mt="13px">
                  Reseller Business Plan
                </Paragraph>
              </FlexBox>
              <FlexBox>
                <input
                  style={{
                    marginTop: "15px",
                  }}
                  value="Support Business Plan"
                  type="radio"
                  {...register("services", {
                    required: {
                      value: true,
                      message: "Service is required",
                    },
                  })}
                />
                <Paragraph mx={2} mt="13px">
                  Support Business Plan
                </Paragraph>
              </FlexBox>
              {errors.services && (
                <span style={{ color: "red" }}>Service is required</span>
              )}
            </Grid>

            <Grid item sm={6} lg={4} xs={12}>
              <Label style={{ fontSize: "18px" }}>Quick overview :</Label>
              <Paragraph>(You Business plan)</Paragraph>
            </Grid>
            <Grid item sm={6} lg={8} xs={12}>
              <AddressInput
                placeholder="Quick overview"
                {...register("overview", {
                  required: {
                    value: true,
                    message: "Overview is required",
                  },
                })}
              />
              {errors.overview && (
                <span style={{ color: "red" }}>Overview is required</span>
              )}
            </Grid>
            <Button
              style={{
                marginLeft: "35%",
                color: "#ffff",
                fontSize: "14px",
                fontWeight: "normal",
              }}
              mt={2}
              bg="#1CAB8F"
              onClick={handleSubmit(onSubmit)}
            >
              Send Message
            </Button>
          </Grid>
        </Quotes>
      </form>
    </Container>
  );
};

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

export const Quotes = styled.div`
  margin-top: 50px;
  margin-left: 25%;
  margin-right: 25%;

  @media only screen and (max-width: 770px) {
    margin-left: 10%;
    margin-right: 10%;
  }
`;

export default Quote;
