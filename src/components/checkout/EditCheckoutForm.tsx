import { Formik } from "formik";
 import { useRouter } from "next/router";
import React  from "react";
 import countryList from "../../data/countryList";
import Button from "../buttons/Button";
import { Card1 } from "../Card1";
import Grid from "../grid/Grid";
import Select from "../Select";
import TextField from "../text-field/TextField";
 import TextArea from "@component/textarea/TextArea";
 import styled from "styled-components";
import { Paragraph } from "@component/Typography";
import * as yup from "yup";
import FlexBox from "@component/FlexBox";

const EditCheckoutForm = () => {
  // const [sameAsShipping, setSameAsShipping] = useState(false);
  const router = useRouter();

  const handleFormSubmit = async (values) => {
    console.log(values);
    router.push("/payment");
  };

  // const handleCheckboxChange = (
  //   values: typeof initialValues,
  //   setFieldValue
  // ) => ({ target: { checked } }) => {
  //   setSameAsShipping(checked);
  //   setFieldValue("same_as_shipping", checked);
  //   setFieldValue("billing_name", checked ? values.shipping_name : "");
  // };

  const phoneCode = [
    { value: 'bd', label: '+880' },
    { value: 'bd', label: '+880' },
    { value: 'bd', label: '+880' },

    { value: 'bd', label: '+880' },

    { value: 'bd', label: '+880' },


  ]

  return (

    <Formik
    initialValues={initialValues}
    validationSchema={checkoutSchema}
    onSubmit={handleFormSubmit}
  >
    {({
      values,
      errors,
      touched,
      handleChange,
      handleBlur,
      handleSubmit,
      setFieldValue,
    }) => (
      <form onSubmit={handleSubmit}>
        <Card1 mb="2rem">
          <Headline>
             <Paragraph  color= "#127DC6" >02. Where do you want us to deliver? Please Fillup</Paragraph>
             {/* <Checkboxed>
             <CheckBox
             />
             No, I want to pickup 
             </Checkboxed> */}

          </Headline>
          <Grid container spacing={7}>
            <Grid item sm={6} lg={7} xs={12}>
              <Label>Full Name</Label>
              <TextField
                name=" "
                 fullwidth
                mb="1rem"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.shipping_name || ""}
                errorText={touched.shipping_name && errors.shipping_name}
              />
             
            </Grid>
            <Grid item  lg={5} sm={6} xs={12}>
                 <Label>Phone Number</Label>
                <FlexBox>
                  <div style={{width:"95px",marginRight:"5px" }}>
                   <Select
                   mb="1rem"
                   options={phoneCode}
                   
                />
                </div>
                <TextField
                  name=""
                   fullwidth
                  mb="1rem"
                  onBlur={handleBlur}
                  onChange={handleChange}
               
                />
                </FlexBox>        
            </Grid>
          </Grid>

          <Grid container spacing={7}>
            <Grid item sm={6} lg={7} xs={12}>
            <Label>Address</Label>

            <TextArea
              style={{ height: "84px" }}
              name=" "
              fullwidth
              mb="1rem"
            />
             
            </Grid>
            <Grid item sm={6} lg={5} xs={12}>
            <Label>Postal Code /Zip</Label>

              <TextField
                name=" "
                 fullwidth
                mb="1rem"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.shipping_name || ""}
                errorText={touched.shipping_name && errors.shipping_name}
              />
             
            </Grid>
          </Grid>


          <Grid container spacing={7}>
            <Grid item sm={6} lg={4} xs={12}>
            <Label>Country</Label>

            <Select
                mb="1rem"
                 options={countryList}
                value={values.shipping_country || "US"}
                onChange={(country) => {
                  setFieldValue("shipping_country", country);
                }}
                errorText={
                  touched.shipping_country && errors.shipping_country
                }
              />
             
            </Grid>
            <Grid item sm={6} lg={4} xs={12}>
            <Label>State</Label>

            <Select
                mb="1rem"
                 options={countryList}
                value={values.shipping_country || "US"}
                onChange={(country) => {
                  setFieldValue("shipping_country", country);
                }}
                errorText={
                  touched.shipping_country && errors.shipping_country
                }
              />
             
            </Grid>
            <Grid item sm={6} lg={4} xs={12}>
            <Label>City</Label>

            <Select
                mb="1rem"
                 options={countryList}
                value={values.shipping_country || "US"}
                onChange={(country) => {
                  setFieldValue("shipping_country", country);
                }}
                errorText={
                  touched.shipping_country && errors.shipping_country
                }
              />
             
            </Grid> 
            <ContButton>
               
                <Button style={{color:"#ffff"}}  backgroundColor= "#127DC6"  variant="contained" type="submit" fullwidth>
                  Update
                </Button>
            
            </ContButton>
          </Grid>
          
        </Card1>
          

       
      </form>
    )}
  </Formik>

  );
};

const initialValues = {
    shipping_name: "",
    shipping_email: "",
    shipping_contact: "",
    shipping_company: "",
    shipping_zip: "",
    shipping_country: "",
    shipping_address1: "",
    shipping_address2: "",
  
    billing_name: "",
    billing_email: "",
    billing_contact: "",
    billing_company: "",
    billing_zip: "",
    billing_country: "",
    billing_address1: "",
    billing_address2: "",
  };
  
  const checkoutSchema = yup.object().shape({
    // shipping_name: yup.string().required("required"),
    // shipping_email: yup.string().email("invalid email").required("required"),
    // shipping_contact: yup.string().required("required"),
    // shipping_zip: yup.string().required("required"),
    // shipping_country: yup.object().required("required"),
    // shipping_address1: yup.string().required("required"),
    // billing_name: yup.string().required("required"),
    // billing_email: yup.string().required("required"),
    // billing_contact: yup.string().required("required"),
    // billing_zip: yup.string().required("required"),
    // billing_country: yup.string().required("required"),
    // billing_address1: yup.string().required("required"),
  });

export const Headline = styled.div`
display:flex;
justify-content:space-between;
 margin-bottom:30px;

`
export const Checkboxed = styled.div`
display:flex;
justify-content:space-between;
 

`

export const Label = styled.label`
 font-size:13px;
 font-weight:bold;

`
export const ContButton = styled.div`
float: right ;
margin-top: 20px;
text-transform: uppercase;


`



export default EditCheckoutForm;