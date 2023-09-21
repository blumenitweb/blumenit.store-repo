import React from "react";
import Box from "../Box";
import Button from "../buttons/Button";
import FlexBox from "../FlexBox";
import Rating from "../rating/Rating";
import TextArea from "../textarea/TextArea";
import TextField from "../text-field/TextField";
import Typography, { H2, H5 } from "../Typography";
import BlogCommentReply from "./BlogCommentReply";
import { useFormik } from "formik";
import * as yup from "yup";
import { BlogSingleListProps } from "@redux/types/apiProps";
import { API_BASE_URL } from "pages/api/hello";
import { useAppSelector } from "@redux/hooks";
import { toast } from "react-toastify";
 
export interface BlogReviewProps {}

const BlogComment: React.FC<BlogSingleListProps> = ({
  ...blogDetails
}) => {
  const userInfo = useAppSelector((state: any) => state.auth.userInfo);

  // var token = userInfo?.access_token;
  // if(!userInfo?.access_token){
  //   token = userInfo?.data?.access_token;
  // }

  const handleFormSubmit = async (values, { resetForm }) => {
    resetForm();
    //add product id to values
    values.blog = blogDetails.id;
    values.user = userInfo?.data?.user_id;

    //post values to api
    const response = await fetch(`${API_BASE_URL}/blog-review-create/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",

        // "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(values),
    });
      if(response.status == 201){
      toast("Review added successfully", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        });
        setTimeout(() => {
          window.location.reload();
        }, 1000);
    }else{
      toast("Review add Failed", {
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
    <Box>
        <Typography py={3} fontSize={20} px={4}>All Comments</Typography>
        <Typography ml={3}>
 {blogDetails?.blog_reviews?.map((item, ind) => (
        <BlogCommentReply {...item} key={ind} />
      ))}
        </Typography>
     
 <Typography pb={5} margin={4}>
    
 <H2 fontWeight="600" mt="30px" mb="20">
        Write a Review for this Blog
      </H2>

      <form onSubmit={handleSubmit}>

      <Box  mb="24px">
          <FlexBox mb="12px">
            <H5 color="gray.700" mr="6px">
              Your Name
            </H5>
            <H5 color="error.main">*</H5>
          </FlexBox>

          <TextField
            name="reviewer_name"
            fullwidth
            placeholder=" Your name..."
            onBlur={handleBlur}
            onChange={handleChange}
            value={values.reviewer_name || ""}
            errorText={touched.reviewer_name && errors.reviewer_name}
          />
        </Box>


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
            rows={4}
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
 </Typography>
    </Box>
  );
};



const initialValues = {
rating_number: "",
  review_text: "",
  date: new Date().toISOString(),
  reviewer_name: "",
};

const reviewSchema = yup.object().shape({
  rating_number: yup.number().required("required"),
  review_text: yup.string().required("required"),
  reviewer_name: yup.string().required("required"),

});

export default BlogComment;
