import React, { useState, useEffect } from "react";
import Container from "@component/Container";
import { Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";
import Icon from "@component/icon/Icon";
import FlexBox from "@component/FlexBox";
import Card from "@component/Card";
import styled from "@emotion/styled";
//  import countryList from "@data/countryList";
import TextArea from "@component/textarea/TextArea";
import Button from "@component/buttons/Button";
import { Card3 } from "@component/Card1";
import Typography from "@component/Typography";
import { toast } from "react-toastify";
import { API_BASE_URL } from "pages/api/hello";
import { SubmitHandler, useForm } from "react-hook-form";
import axios from "axios";

const Corporate: React.FC = () => {
  const [detailsText, setDetailsText] = React.useState("");
  const [show, setShow] = React.useState(false);
  console.log(setShow);
  const [countryList, setCountryList] = useState<any>([]);
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<any>();
  const onSubmit: SubmitHandler<any> = async (data) => {
    const formData = new FormData();
    formData.append("first_name", data.first_name);
    formData.append("last_name", data.last_name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("company_name", data.company_name);
    formData.append("region", data.region);
    formData.append("details_text", detailsText);
    formData.append(
      "attached_file",
      data.attached_file[0] ? data.attached_file[0] : ""
    );
    const response = await fetch(`${API_BASE_URL}/create-corporate-deal/`, {
      method: "POST",
      body: formData,
    });

    if (response.status === 201) {
      toast.success("Your message has been sent successfully", {
        containerId: "cuponmessage",
      });
      setTimeout(() => {
        window.location.reload();
      }, 2000);
      // setShow(true);
    } else {
      toast.error("CorporateDeal with this email already exists", {
        containerId: "cuponmessage",
      });
    }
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

  return (
    <>
      <link rel="stylesheet" type="text/css" href="../css/style.css" />
      <Container mb={5}>
        {/* <ToastContainer containerId="e" draggable={false} /> */}
        <Typography
            className="custom-corporate"
            style={{
              backgroundRepeat: "no-repeat",
              borderRadius: "3px",
              marginTop: "-20px",
              backgroundSize: "100% 100%",
              backgroundPosition: "center",
              textAlign: "center",
            }}
        >
          <Paragraph
              padding="17%"
              textAlign="center"
              color="#ffff"
              fontWeight={800}
              fontSize={40}
          >
            {" "}
          </Paragraph>
        </Typography>

        <Card>
          <form>
            <Typography style={{ marginTop: "50px" }}>
              <Grid container spacing={6}>
                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <Typography pr="9%" style={{ padding: "20px" }}>
                    <Paragraph
                        fontFamily="Montserrat"
                        color="#2C5DAA"
                        fontWeight={800}
                        fontSize={35}
                    >
                      Share your idea for
                      <br />
                      <span style={{ color: "#1CAB8F" }}>Corporate Deal</span>
                    </Paragraph>
                    <Paragraph>
                      Let’s explore how Blumenit can work with you.
                    </Paragraph>
                    <Typography
                        style={{ backgroundColor: "#CDF3EC", marginTop: "30px" }}
                    >
                      <Typography style={{ padding: "20px" }}>
                        <FlexBox color="#0A604F">
                          <Icon size="14px" mr={2}>
                            sign
                          </Icon>{" "}
                          A request for information about the project inquiry,
                          service, or other business queries you are looking for.{" "}
                        </FlexBox>
                        <Paragraph
                            mt={2}
                            borderBottom="2px solid #5FBEAC"
                        ></Paragraph>

                        <FlexBox color="#0A604F" mt={2}>
                          <Icon size="14px" mr={2}>
                            sign
                          </Icon>{" "}
                          Blumenit will take responsibility to make your projects,
                          service easier by taking prompt action.{" "}
                        </FlexBox>
                        <Paragraph
                            mt={2}
                            borderBottom="2px solid #5FBEAC"
                        ></Paragraph>

                        <FlexBox color="#0A604F" mt={2}>
                          <Icon size="14px" mr={2}>
                            sign
                          </Icon>{" "}
                          We do honor & believe to have sincere dedication for the
                          contract and getting best positive plan for your
                          projects or service.{" "}
                        </FlexBox>
                      </Typography>
                    </Typography>
                    <Typography
                        style={{
                          marginTop: "40px",
                          height: "100px",
                          backgroundColor: "#1CAB8F",
                        }}
                    >
                      <Typography style={{ padding: "20px" }}>
                        <input type="file" {...register("attached_file")} />
                        <Paragraph fontWeight={500} color="#ffff" fontSize={16}>
                          Attached your inquiry
                        </Paragraph>
                        <Paragraph fontSize={12}>
                          (Max 4 MB, doc, docx, pdf)
                        </Paragraph>
                      </Typography>
                    </Typography>
                    <Paragraph mt={1} fontSize={12}>
                      Already registered?
                      <a href="/login">
                      <span style={{ color: "#107D67", fontWeight: "bold" }}>
                        {" "}
                        Sign In
                      </span>
                      </a>
                    </Paragraph>
                  </Typography>
                </Grid>
                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <Typography pr="9%" style={{ padding: "20px" }}>
                    <Typography
                        style={{ padding: "30px", backgroundColor: "#F2F4F8" }}
                    >
                      <Grid container spacing={7}>
                        <Grid item sm={6} lg={6} xs={12}>
                          <Label>First Name</Label>
                          <AddressInput
                              {...register("first_name", { required: true })}
                              placeholder="First Name"
                          />
                          {errors.first_name && (
                              <span style={{ color: "red" }}>
                            This field is required
                          </span>
                          )}
                        </Grid>
                        <Grid item lg={6} sm={6} xs={12}>
                          <Label>Last Name</Label>
                          <AddressInput
                              {...register("last_name", { required: true })}
                              placeholder="Last Name"
                          />
                          {errors.last_name && (
                              <span style={{ color: "red" }}>
                            This field is required
                          </span>
                          )}
                        </Grid>
                      </Grid>

                      <Grid container spacing={7}>
                        <Grid item sm={12} lg={12} xs={12}>
                          <Label>Work Email</Label>

                          <AddressInput
                              type="email"
                              {...register("email", { required: true })}
                              placeholder="Email"
                          />
                          {errors.email && (
                              <span style={{ color: "red" }}>
                            This field is required
                          </span>
                          )}
                        </Grid>
                      </Grid>

                      <Grid container spacing={7}>
                        <Grid item sm={12} lg={12} xs={12}>
                          <Label>Company Name</Label>

                          <AddressInput
                              {...register("company_name", { required: true })}
                              placeholder="Company Name"
                          />
                          {errors.company_name && (
                              <span style={{ color: "red" }}>
                            This field is required
                          </span>
                          )}
                        </Grid>
                      </Grid>

                      <Grid container spacing={7}>
                        <Grid item sm={12} lg={12} xs={12}>
                          <Label>Phone Number</Label>
                          <FlexBox>
                            {/* <Typography style={{ width: "95px", marginRight: "5px" }}>
                          <Select
                            mb="1rem"
                            options={phoneCode}

                          />
                        </Typography> */}
                            <AddressInput
                                {...register("phone", { required: true })}
                                placeholder="Phone Number"
                            />
                          </FlexBox>
                          {errors.phone && (
                              <span style={{ color: "red" }}>
                            This field is required
                          </span>
                          )}
                        </Grid>
                      </Grid>
                      <Grid container spacing={7}>
                        <Grid item sm={12} lg={12} xs={12}>
                          <Label>Country or region *</Label>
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
                              {...register("region", {
                                required: {
                                  value: true,
                                  message: "Country is required",
                                },
                              })}
                          >
                            <option value="">Select Country</option>
                            {countryList?.map((country) => (
                                <option key={country.code} value={country.title}>
                                  {country.title}
                                </option>
                            ))}
                          </select>
                          {errors.region && (
                              <span style={{ color: "red" }}>
                            This field is required
                          </span>
                          )}
                        </Grid>
                      </Grid>

                      <Grid container spacing={7}>
                        <Grid item sm={12} lg={12} xs={12}>
                          <Label>
                            Do you have any corporate deal? We are here to do
                            that!
                          </Label>
                          <TextArea
                              rows={5}
                              cols={60}
                              onChange={(e) => setDetailsText(e.target.value)}
                              placeholder="How can we help you?"
                              required
                          />
                          {/* <AddressInput
                          style={{ height: "120px" }}
                          {...register("details_text")}

                          placeholder="How can we help you?"

                        /> */}
                        </Grid>
                      </Grid>
                      <Paragraph fontSize={13}>
                        By submitting this form, I acknowledge receipt of the{" "}
                        <br />{" "}
                      </Paragraph>
                      <a style={{ color: "#F73F00" }} href="/privacy-policy">
                        Blumenit Privacy Policy.
                      </a>
                      <Paragraph fontSize={13} mt={2}>
                        Fields marked with an asterisk (*) are required.
                      </Paragraph>
                      <Button
                          onClick={handleSubmit(onSubmit)}
                          style={{
                            color: "#ffff",
                            fontSize: "14px",
                            fontWeight: "normal",
                          }}
                          mt={2}
                          bg="#1CAB8F"
                      >
                        Submit
                      </Button>
                      {/* <Button style={{ color: "#ffff", fontSize: "14px", fontWeight: "normal" }} mt={2} bg="#1CAB8F">Submit</Button> */}
                    </Typography>
                  </Typography>
                </Grid>
              </Grid>
            </Typography>
          </form>
        </Card>
        <>
          {show ? (
              <>
                <Card3 mt={5}>
                  <Grid container spacing={7}>
                    <Grid item sm={12} md={4} lg={4} xs={12}>
                      <FooterLeft>
                        <img
                            width="30%"
                            src="assets/images/corporate/circlesign.png"
                            alt=""
                        />
                        <Paragraph color="#ffff">Succefully Sent !</Paragraph>
                      </FooterLeft>
                    </Grid>
                    <Grid item sm={12} md={8} lg={8} xs={12}>
                      <FooterRight>
                        <Paragraph paddingTop="5%" color="#234A9B">
                          Thank you for sending{" "}
                        </Paragraph>
                        <Paragraph color="#234A9B">
                          your inquiry for corporate deals Corporate Deal{" "}
                        </Paragraph>
                        <Paragraph
                            mt={1}
                            ml="250px"
                            mr="250px"
                            borderBottom="1px solid #CBD2E0"
                        ></Paragraph>
                        <Paragraph mt={1} color="#0A604F">
                          We will review your inquiry and reply you via mail
                        </Paragraph>
                      </FooterRight>
                    </Grid>
                  </Grid>
                </Card3>
              </>
          ) : null}
        </>
      </Container>
    </>
  );
};

export const Label = styled.label`
  font-size: 13px;
  font-weight: normal;

  .required:after {
    color: #e32;
    content: " *";
    display: inline;
  }
`;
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
export const FooterLeft = styled.div`
  background-color: #1cab8f;
  height: 180px;
  width: 100%;
  text-align: center;
  border-radius: 6px;
`;
export const FooterRight = styled.div`
  text-align: center;
  width: 100%;
`;

export default Corporate;
