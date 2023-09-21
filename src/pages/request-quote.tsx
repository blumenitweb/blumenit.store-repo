import CheckoutNavLayout from "@component/layout/CheckoutNavLayout";
 import React from "react";
 import Quote from "@component/Contact/RequestQuote";
 const About = () => {
  return (
    <div>
      <Quote/>
    </div>
  );
};

About.layout = CheckoutNavLayout;

export default About;
