import React from "react";
import Container from "@component/Container";
import { Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";
import Icon from "@component/icon/Icon";
import { H1 } from "@component/Typography";
import Card from "@component/Card";
import Typography from "@component/Typography";
import FlexBox from "@component/FlexBox";
import TextArea from "@component/textarea/TextArea";
import TextField from "@component/text-field/TextField";
import { Label } from "@component/corporate/Corporate";
import Button from "@component/buttons/Button";
import Link from "next/link";
import * as yup from "yup";
import { useFormik } from "formik";
import { API_BASE_URL } from "pages/api/hello";
import { toast } from "react-toastify";
import styled from "styled-components";
import { useAppSelector } from "@redux/hooks";
const ContactUs: React.FC = () => {
    const homeInfo = useAppSelector((state) => state.homeData.homeInfo);

    const handleFormSubmit = async (values, { resetForm }) => {
        resetForm();
       
        const response = await fetch(`${API_BASE_URL}/contact-us/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });
        const data = await response.json();
        console.log(data);
        if(response.status == 200){
          toast("Message sent successfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            });
            // setTimeout(() => {
            //   window.location.reload();
            // }, 1000);
        }else{
          toast("Message sent Failed", {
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
        // setFieldValue,
    } = useFormik({
        initialValues: initialValues,
        validationSchema: contactUsSchema,
        onSubmit: handleFormSubmit,
    });


    const emaiLlink = `https://mail.google.com/mail/?view=cm&fs=1&to=connect@blumenit.com&su=SUBJECT&body=BODY`


    

    return (
        <>
            <link rel="stylesheet" type="text/css" href="../css/style.css" />
            <Container>
                {/* <ToastContainer containerId="d" draggable={false} /> */}
                <Typography
                    className="custom-contact"
                    style={{
                        backgroundRepeat: "no-repeat",
                        borderRadius: "3px",
                        marginTop: "-20px",
                        backgroundSize: "100% 100%",
                        backgroundPosition: "center",
                        textAlign: "center",
                    }}
                >
                    <Paragraph padding="17%" textAlign="center" color="#ffff" fontWeight={800} fontSize={40}> </Paragraph>

                </Typography>
                <Typography ml="5%" mr="5%" mt={4}>
                    <Grid container spacing={5}>
                        <Grid item lg={5} md={6} sm={12} xs={12}>
                            <Card padding={4}>
                                <FlexBox>
                                    <Icon mt={3} size="60px">
                                        location
                                    </Icon>
                                    <Typography ml={4}>
                                        <Paragraph fontWeight={800} fontSize={22}>
                                            Dubai
                                        </Paragraph>
                                        <Paragraph mt={2} fontSize={12}>
                                            Al Souq Al Kabeer Building 01, 
                                            Office No: 36. SOUK AL KABEER, 
                                            COMPUTER STREET. Bur Dubai. UAE

                                        </Paragraph>
                                        <Paragraph mb={4} mt={4} borderBottom="1px solid #CCCCE3"></Paragraph>
                                    </Typography>

                                </FlexBox>
                                <FlexBox>
                                    <Icon mt={2} size="60px">
                                        contactcall
                                    </Icon>
                                    <Typography width="100%" ml={4}>
                                        <Paragraph mt={2} fontSize={12}>
                                            WhatsApp: +971559398974
                                        </Paragraph>
                                        <Paragraph mt={2} fontSize={12}>
                                            Phone: +971559398974
                                        </Paragraph>
                                        <Paragraph mb={4} mt={4} borderBottom="1px solid #CCCCE3"></Paragraph>
                                    </Typography>

                                </FlexBox>
                                <FlexBox>
                                    <Icon mt={2} size="60px">
                                        messeges
                                    </Icon>
                                    <Typography ml={4}>
                                        <Paragraph fontWeight={800} fontSize={22}>
                                            Our mail address
                                        </Paragraph>
                                        <Paragraph mt={2} fontSize={12}>
                                            connect@blumenit.com</Paragraph>
                                    </Typography>

                                </FlexBox>
                            </Card>

                        </Grid>
                        <Grid item lg={7} md={6} sm={12} xs={12}>
                            <form onSubmit={handleSubmit}>
                                <div>
                                    <Typography pr="9%" >
                                        <Typography mt={3}>
                                            <H1 style={{ position: "absolute", color: "#E6E6E6", marginTop: "-50px" }} fontSize={70}>Contacts</H1>
                                            <H1 style={{ position: "relative", }} >Get in Touch With Us</H1>

                                        </Typography>
                                        <Typography mt={3}>
                                            <Grid container spacing={7}>
                                                <Grid item sm={12} lg={12} xs={12}>
                                                    <Label>Name</Label>

                                                    <TextField
                                                        name="name"
                                                        placeholder="Name"
                                                        fullwidth
                                                        mb="0.2rem"
                                                        onBlur={handleBlur}
                                                        onChange={handleChange}
                                                        value={values.name || ""}
                                                        errorText={touched.name && errors.name}
                                                    />

                                                </Grid>

                                            </Grid>

                                            <Grid container spacing={7}>
                                                <Grid item sm={6} lg={6} xs={12}>
                                                    <Label>Email</Label>
                                                    <TextField
                                                        name="email"
                                                        type="email"
                                                        fullwidth
                                                        mb="0.2rem"
                                                        placeholder="Email Address"
                                                        onBlur={handleBlur}
                                                        onChange={handleChange}
                                                        value={values.email || ""}
                                                        errorText={touched.email && errors.email}
                                                    />

                                                </Grid>
                                                <Grid item lg={6} sm={6} xs={12}>
                                                    <Label>Phone</Label>
                                                    <TextField
                                                        name="phone"
                                                        fullwidth
                                                        mb="0.2rem"
                                                        placeholder="Phone"
                                                        onBlur={handleBlur}
                                                        onChange={handleChange}
                                                        value={values.phone || ""}
                                                        errorText={touched.phone && errors.phone}
                                                    />

                                                </Grid>
                                            </Grid>
                                            <Grid container spacing={7}>
                                                <Grid item sm={12} lg={12} xs={12}>

                                                    <TextArea
                                                        style={{ height: "120px" }}
                                                        name="message"
                                                        fullwidth
                                                        placeholder="Message goes here"
                                                        mb="0.2rem"
                                                        onBlur={handleBlur}
                                                        onChange={handleChange}
                                                        value={values.message || ""}
                                                        errorText={touched.message && errors.message}
                                                    />
                                                </Grid>
                                            </Grid>
                                            <Button style={{ color: "#ffff", fontSize: "14px", fontWeight: "normal" }} mt={2} bg="#1CAB8F" disabled={!(dirty && isValid)}>Send Message</Button>
                                        </Typography>
                                    </Typography>
                                </div>
                            </form>
                        </Grid>

                    </Grid>

                </Typography>

                <Card mt={5}>
                    <div className="map-container" style={{ textAlign: "center" }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d225.5178674330305!2d55.290144!3d25.2609669!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f4339300b0449%3A0x316fc5b9d1e98827!2sBlumen%20IT!5e0!3m2!1sen!2sbd!4v1726420980022!5m2!1sen!2sbd"
                            width="100%"
                            height="600"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </Card>

                <Card pl="5%" pr="5%" mt={5}>
                    <Typography>
                        <Grid container
                              spacing={7}>
                            <Grid item lg={4} md={6} xs={12} sm={12}>
                                <a target="_blank" rel="noopener noreferrer" href={emaiLlink} >

                                    <HELPTag >
                                        <Icon ml="35%" mr="35%" size="60px">email</Icon>
                                        <Paragraph fontSize={22}>
                                            How can we help you?
                                        </Paragraph>
                                        <Paragraph>
                                            Send us an e-mail
                                        </Paragraph>
                                    </HELPTag>
                                </a>

                            </Grid>
                            <Grid item lg={4} md={6} xs={12} sm={12}>

                                <a href="tel:+971559398974" >
                                    <HELPTag>
                                        <Icon ml="35%" mr="35%" size="60px">call</Icon>
                                        <Paragraph fontSize={22}>
                                            Feel free to get in touch?
                                        </Paragraph>
                                        <Paragraph >
                                            Give us a call today
                                        </Paragraph>
                                    </HELPTag>
                                </a>

                            </Grid>
                            <Grid item lg={4} md={6} xs={12} sm={12}>
                                <Link href="/request-quote">
                                    <HELPTag   style={{
                                        cursor: "pointer",
                                    }}>
                                        <Icon ml="35%" mr="35%" size="60px">messege</Icon>
                                        <Paragraph fontSize={22}>
                                            Ready to request quote?
                                        </Paragraph>
                                        <Paragraph>
                                            Describe your Business Plan
                                        </Paragraph>
                                    </HELPTag>
                                </Link>

                            </Grid>
                        </Grid>
                    </Typography>
                </Card>


            </Container>
        </>
    );
};

const initialValues = {
    name: "",
    email: "",
    phone: "",
    message: "",
};

const contactUsSchema = yup.object().shape({
    name: yup.string().required("required"),
    email: yup.string().email().required("required"),
    phone: yup.string().required("required"),
    message: yup.string().required("required"),
});


export const HELPTag = styled.div`
padding:30px;
text-align:center;
background-color:#F2F4F8;
 
:hover{
    background-color:#2C5DAA;
    color:#ffff;
 
}
  
`;



export default ContactUs;
