import Box from "@component/Box";
import Button from "@component/buttons/Button";
import { Card1 } from "@component/Card1";
import Grid from "@component/grid/Grid";
import DashboardLayout from "@component/layout/CustomerDashboardLayout";
import DashboardPageHeader from "@component/layout/DashboardPageHeader";
import styled from "@emotion/styled";
import Link from "next/link";
import { API_BASE_URL } from "pages/api/hello";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useAppSelector } from "@redux/hooks";
import { ProfileProps } from "@redux/types/apiProps";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { logoutAction } from "@redux/reducers/authReducer";

const ProfileEditor = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);
  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  var token = userInfo?.access_token;
  if (!userInfo?.access_token) {
    token = userInfo?.data?.access_token;
  }
  var userDetails: ProfileProps = JSON.parse(
    localStorage.getItem("userDetails1")
  );
  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    defaultValues: {
      name: userDetails?.name,
      email: userDetails?.email,
      phone: userDetails?.phone,
      birth_date: userDetails?.birth_date,
    },
  });

  const onSubmit = (data: any) => {
    try {
      data.others_info = [
        {
          birth_date: data?.birth_date || null,
        },
      ];
      fetch(`${API_BASE_URL}/customer/profile/${userDetails?.id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }).then((res) => {
        if (res.status === 401) {
          toast.error("Your session has expired. Please login again");
          setTimeout(() => {
            dispatch(logoutAction());
            router.push("/login");
          }, 2000);
        } else if (res.status === 200) {
          toast("Profile updated successfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setTimeout(() => router.push("/profile"), 3000);
        } else {
          toast.error("Profile update Failed");
        }
      });
    } catch (err) {
      console.log(err);
      toast("Profile update Failed", {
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
    }
  };

  return (
    <div>
      <DashboardPageHeader
        iconName="user_filled"
        title="Edit Profile"
        button={
          <Link href="/profile">
            <Button color="primary" bg="primary.light" px="2rem">
              Back to Profile
            </Button>
          </Link>
        }
      />

      <Card1>
        {/* <FlexBox alignItems="flex-end" mb="22px">
          <Avatar src="/assets/images/faces/ralph.png" size={64} />

          <Box ml="-20px" zIndex={1}>
            <label htmlFor="profile-image">
              <Button
                as="span"
                size="small"
                bg="gray.300"
                color="secondary"
                height="auto"
                p="6px"
                borderRadius="50%"
              >
                <Icon>camera</Icon>
              </Button>
            </label>
          </Box>
          <Hidden>
            <input
              className="hidden"
              onChange={(e) => console.log(e.target.files)}
              id="profile-image"
              accept="image/*"
              type="file"
            />
          </Hidden>
        </FlexBox> */}

        <form>
          <Box mb="30px">
            <Grid container horizontal_spacing={6} vertical_spacing={4}>
              <Grid item md={6} xs={12}>
                <Label>Full Name</Label>
                <AddressInput
                  defaultValue={userDetails?.name}
                  {...register("name")}
                />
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
                    Phone number is required
                  </p>
                )}
              </Grid>
              <Grid item md={6} xs={12}>
                <Label>Email</Label>
                <AddressInput
                  {...register("email", {
                    required: {
                      value: true,
                      message: "Email is required",
                    },
                  })}
                />
                {errors?.email?.type && errors?.email?.type === "required" && (
                  <p
                    className="errorInput"
                    style={{
                      color: "#F85633",
                    }}
                  >
                    Email is required
                  </p>
                )}
              </Grid>
              <Grid item md={6} xs={12}>
                <Label>Birth Date</Label>
                <AddressInput type="date" {...register("birth_date")} />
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

ProfileEditor.layout = DashboardLayout;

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

export default ProfileEditor;
