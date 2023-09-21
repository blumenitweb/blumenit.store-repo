import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
 import React from "react";
 import ContactUs from "@component/Contact/ContactUs";
const About = () => {
  return (
    <div>
      <ContactUs/>
    </div>
  );
};

About.layout = CheckoutNavLayout;

export default About;
