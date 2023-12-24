// import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import { Card1 } from "../Card1";
import Grid from "../grid/Grid";
import styled from "styled-components";
import Icon from "../icon/Icon";
// import TextField from "../text-field/TextField";
// import FlexBox from "@component/FlexBox";
// import Select from "@component/Select";
import { Label } from "./CheckoutForm";
import Link from "next/link";
// import Button from "@component/buttons/Button";
// import { Paragraph } from "@component/Typography";
const LoginForm = () => {
  const router = useRouter();

  const handleFormSubmit = async (values) => {
    console.log(values);
    router.push("/checkout");
  };
  // const phoneCode = [
  //   { value: 'bd', label: '+880' },
  //   { value: 'bd', label: '+880' },
  //   { value: 'bd', label: '+880' },

  //   { value: 'bd', label: '+880' },

  //   { value: 'bd', label: '+880' },

  // ]

  return (
    <div>
      <Head>
        <a href="/cart" style={{ color: "#2C5DAA" }}>
          Already Registered ?
        </a>
      </Head>
      <form onSubmit={handleFormSubmit}>
        <Grid container spacing={6}>
          <Grid item lg={4} sm={5} xs={12}>
            {/* <UserButton>
              <Icon style={{ color: "#ffff", paddingLeft: "10px", fontWeight: "800" }} variant="large">user</Icon><span style={{ fontSize: "14px", color: "#ffff", padding: "8px" }}>As Guest</span>
            </UserButton> */}

            <Link href={`/login`}>
              <UserButton style={{ backgroundColor: "#1CAB8F" }}>
                <Icon
                  style={{
                    color: "#ffff",
                    paddingLeft: "10px",
                    fontWeight: "800",
                  }}
                  variant="large"
                >
                  user
                </Icon>
                <a
                  href="/login"
                  style={{ fontSize: "14px", color: "#ffff", padding: "8px" }}
                >
                  Login
                </a>
              </UserButton>
            </Link>

            <Link href={`/signup`}>
              <UserButton style={{ backgroundColor: "#2C5DAA" }}>
                <Icon
                  style={{
                    color: "#ffff",
                    paddingLeft: "10px",
                    fontWeight: "800",
                  }}
                  variant="large"
                >
                  user
                </Icon>
                <a
                  href="/signup"
                  style={{ fontSize: "14px", color: "#ffff", padding: "8px" }}
                >
                  Register
                </a>
              </UserButton>
            </Link>
          </Grid>
          <Grid item lg={8} sm={7} xs={12}>
            <Card1 mt={3}>
              <Label
                style={{
                  color: "#2C5DAA",
                  fontWeight: "800",
                  fontSize: "18px",
                }}
              >
                Login to Continue Your Order in Blumenit.
              </Label>

              {/* <TextField
                name=" "
                fullwidth
                type="email"
                mb="1rem"
                placeholder="Enter Email"
              />
              <Label>Phone Number</Label>
              <FlexBox>
                <div style={{ width: "95px", marginRight: "5px" }}>
                  <Select
                    mb="1rem"
                    options={phoneCode}
                  />
                </div>

                <TextField
                  name=""
                  fullwidth
                  mb="1rem"
                  placeholder="55xxxxxx"
                />
              </FlexBox>
              <Paragraph mt={4}>Please provide your Email and Mobile Number to
                receive updates via Email and SMS regarding your
                order status and other order tracking details
              </Paragraph>
              <Link href="/checkout">
                <Button mt={4} style={{ color: "white" }} backgroundColor="#127DC6" variant="contained" type="submit" fullwidth>
                  PROCEED
                </Button>
              </Link> */}
            </Card1>
          </Grid>
        </Grid>
      </form>
    </div>
  );
};

export const Head = styled.div`
  padding: 22px;
  background-color: #eaecee;
`;

export const UserButton = styled.button`
  margin-top: 10px;
  width: 150px;
  padding: 6px;
  text-align: center;
  display: flex;
  border-radius: 4px;
  border: 1px solid lightgray;
  hover-effect: true;
  cursor: pointer;
  background-color: #127dc6;
`;
export default LoginForm;
