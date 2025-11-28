// import { useFormik } from "formik";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useCallback, useState } from "react";
// import * as yup from "yup";
import Box from "../Box";
// import Button from "../buttons/Button";
import IconButton from "../buttons/IconButton";
import Divider from "../Divider";
import { useForm, SubmitHandler } from "react-hook-form";
import FlexBox from "../FlexBox";
import Icon from "../icon/Icon";
// import TextField from "../text-field/TextField";
import { H5, Paragraph, SemiSpan, Span } from "../Typography";
import { StyledSessionCard } from "./SessionStyle";
import { LoginImg } from "./SessionStyle";

import { useDispatch } from "react-redux";
import {
  changeLoginState,
  changeUserInfoState,
} from "@redux/reducers/authReducer";
import { loginInfo } from "@redux/types/propsTypes";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import axios from "axios";
import { justifyContent } from "styled-system";

// import { useAppContext } from "@context/app/AppContext";

const Login = () => {
  const [passwordVisibility, setPasswordVisibility] = useState(false);

  const togglePasswordVisibility = useCallback(() => {
    setPasswordVisibility((visible) => !visible);
  }, []);
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<loginInfo>();
  const router = useRouter();
  const [is_login, setIsLogin] = useState<boolean>(true);
  console.log(setIsLogin);

  const onSubmit: SubmitHandler<loginInfo> = async (data) => {

    if (data.phone) {
      const formData = new FormData();
      formData.append("is_login", JSON.stringify(is_login));
      formData.append("phone", data.phone);
      try {
        const response = await axios.post(
          `${API_BASE_URL}/send-otp/`,
          formData
        );

        if (response.status === 201) {
          var data1 = {
            email: data.email,
            phone: data.phone,
            otp: response.data.sent_otp,
            user_id: response.data.user_id,
          };
          localStorage.setItem("userData", JSON.stringify(data1));
          toast(`Otp Send`, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          router.push("/otp1");
        } else {
          toast(`${response.data.details}`, {
            style: {
              color: "#F85633",
            },
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        }
      } catch (error) {
        console.log(error);
        toast(`Invalid credentials`, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }
    } else {
      const request = await fetch(`${API_BASE_URL}/login/`, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (request.status === 200) {
        const response = await request.json();
        dispatch(changeLoginState(true));
        dispatch(changeUserInfoState(response));
        toast(`Login successful`, {
          position: "top-right",
          autoClose: 500,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        localStorage.setItem("userInfo", JSON.stringify(response));

        const shouldExclude = localStorage.getItem("shouldExclude");
        if (shouldExclude) {
          localStorage.removeItem("shouldExclude");
          router.push("/");
          // setTimeout(() => router.push("/"), 2000);
        } else {
          localStorage.removeItem("shouldExclude");
          router.back();
          // setTimeout(() => router.back(), 2000);
        }
      } else {
        const response = await request.json();
        toast(`${response.data.message}`, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }
    }
  };

  return (
    <StyledSessionCard>
      <FlexBox>
          <div className="content content-login">
            <form>
            <Paragraph
              fontWeight={500}
              fontSize={20}
              textAlign="center"
              mb="0.5rem"
            >
              ACCOUNT LOGIN
            </Paragraph>
              <FlexBox justifyContent="center">
            <H5
              fontWeight="400"
              fontSize="12px"
              color="text.hint"
              textAlign="center"
              mb="2.25rem"
              width="350px"
            >
              Log in to get in the moment Update on <br />
              the things that interest you.
            </H5>
            </FlexBox>
            <Box className="loginComponent">
            <div
              style={{
                color: "#000",
                fontSize: "14px",
                marginBottom: "6px",
              }}
            >
              Email
            </div>
            <input
              type="email"
              placeholder="Email"
              {...register("email", {
                required: {
                  value: false,
                  message: "Email is Required",
                },
                pattern: {
                  value:
                    /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
                  message: "Please enter valid email",
                },
              })}
              className="signupInput"
            />
            {errors.email?.type === "required" && (
              <p className="errorInput">Email is required</p>
            )}
            {errors.email?.type === "pattern" && (
              <p className="errorInput">Please enter valid email</p>
            )}
            <div
              style={{
                color: "#000",
                fontSize: "14px",

                marginBottom: "6px",
              }}
            >
              Password
            </div>
            <div style={{ display: "flex" }}>
              <input
                type={passwordVisibility ? "text" : "password"}
                placeholder="Password"
                {...register("password", {
                  minLength: 8,
                  required: {
                    value: false,
                    message: "password is Required",
                  },
                })}
                className="signupInput"
              />

              <IconButton
                style={{ height: "45px" }}
                size="small"
                type="button"
                bg="#e8f0fe"
                mr="0.25rem"
                ml="-50px"
                color={passwordVisibility ? "gray.700" : "gray.600"}
                onClick={togglePasswordVisibility}
              >
                <Icon defaultcolor="currentColor">
                  {passwordVisibility ? "eye-alt" : "eye"}
                </Icon>
              </IconButton>
            </div>

            {errors.password?.type === "minLength" && (
              <p className="errorInput">
                Password must be 8 characters minimum
              </p>
            )}
            {errors.password?.type === "required" && (
              <p className="errorInput">Password is required</p>
            )}
            {/* <Button
            mb="1.65rem"
            variant="contained"
            color="primary"
            borderRadius={50}
            type="submit"
            bg="#1CAB8F"
            fullwidth
          >
            <Paragraph>SIGN IN</Paragraph>
          </Button> */}

            <button className="loginButton" onClick={handleSubmit(onSubmit)}>
              LOGIN
            </button>
              </Box>
            <Box mb="1rem">
              <Divider width="200px" mx="auto" />

              <FlexBox justifyContent="center" mt="-14px">
                <a href="/forgot-password">
                  <Span
                    cursor="pointer"
                    color="#1CAB8F"
                    bg="body.paper"
                    px="1rem"
                  >
                    Forgotten password?
                  </Span>
                </a>
              </FlexBox>
            </Box>
            </form>
                      {/* <form>
            <div
              style={{
                color: "#000",
                fontSize: "14px",

                marginBottom: "6px",
              }}
            >
              Phone Number
            </div>
            <input
              type="text"
              placeholder="Phone Number"
              {...register("phone", {
                required: {
                  value: false,
                  message: "phone number is Required",
                },
                // pattern: {
                //   value: /(^(\+8801))[1|3-9]{1}(\d){8}$/,
                //   message: "Please enter valid phone number",
                // },
              })}
              className="signupInput"
            />
            {errors.phone?.type === "required" && (
              <p className="errorInput">Phone number is required</p>
            )}
            <Link href="/otp">
              <button className="OTPButton" onClick={handleSubmit(onSubmit)}>
                SEND OTP
              </button>
            </Link>
          </form> */}

          <FlexBox justifyContent="center" mb="1.25rem">
            <SemiSpan>Don’t have account?</SemiSpan>
            <Link href="/signup">
              <a>
                <SemiSpan ml="0.5rem" color="#1CAB8F">
                  Sign Up Now
                </SemiSpan>
              </a>
            </Link>
          </FlexBox>
        </div>

        <LoginImg style={{ width: "500px", borderRadius: "15px" }}>
          <img
            style={{ borderRadius: "0px 15px 15px 0px" }}
            src="/assets/images/auth/signin1.PNG"
            height="100%"
            width="100%"
            alt="signin"
          />
        </LoginImg>
      </FlexBox>
    </StyledSessionCard>
  );
};

export default Login;
