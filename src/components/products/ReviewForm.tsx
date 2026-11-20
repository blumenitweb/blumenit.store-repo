import React from "react";
import Box from "../Box";
import Button from "../buttons/Button";
import FlexBox from "../FlexBox";
import Rating from "../rating/Rating";
import TextArea from "../textarea/TextArea";
import { H2, H5 } from "../Typography";
import { useFormik } from "formik";
import * as yup from "yup";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import { authFetch } from "lib/api";

/**
 * "Write a review" form. Split out of ProductReview so formik + yup are only
 * downloaded for logged-in users (ProductReview loads this with
 * next/dynamic, ssr: false). Logged-out visitors never need it.
 */
const ReviewForm: React.FC<{ productId: number; token?: string }> = ({ productId, token }) => {
  const handleFormSubmit = async (values, { resetForm }) => {
    resetForm();
    //add product id to values
    values.product = productId;
    //post values to api
    const response = await authFetch(`${API_BASE_URL}/create-product-review/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(values),
    });

    if (response.status == 201) {
      toast("Review added successfully", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } else {
      toast("You need to purchase this product before leaving a review.", {
        style: {
          color: "#F85633",
          fontWeight: "600"
        },
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };

  const {
    values,
    errors,
    touched,
    dirty,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: reviewSchema,
    onSubmit: handleFormSubmit,
  });

  return (
    <>
      <H2 fontWeight="600" mt="30px" mb="20">
        Write a Review for this product
      </H2>

      <form onSubmit={handleSubmit}>
        <Box mb="20px">
          <FlexBox mb="12px">
            <H5 color="gray.700" mr="6px">
              Your Rating
            </H5>
            <H5 color="error.main">*</H5>
          </FlexBox>

          <Rating
            outof={5}
            color="warn"
            size="medium"
            readonly={false}
            value={values.rating_number || 0}
            onChange={(value) => setFieldValue("rating_number", value)}
          />
        </Box>

        <Box mb="24px">
          <FlexBox mb="12px">
            <H5 color="gray.700" mr="6px">
              Your Review
            </H5>
            <H5 color="error.main">*</H5>
          </FlexBox>

          <TextArea
            name="review_text"
            placeholder="Write a review here..."
            fullwidth
            rows={8}
            onBlur={handleBlur}
            onChange={handleChange}
            value={values.review_text || ""}
            errorText={touched.review_text && errors.review_text}
          />
        </Box>

        <Button
          variant="contained"
          color="primary"
          size="small"
          type="submit"
          disabled={!(dirty && isValid)}
        >
          Submit
        </Button>
      </form>
    </>
  );
};

const initialValues = {
  rating_number: "",
  review_text: "",
  date: new Date().toISOString(),
};

const reviewSchema = yup.object().shape({
  rating_number: yup.number().required("required"),
  review_text: yup.string().required("required"),
});

export default ReviewForm;
