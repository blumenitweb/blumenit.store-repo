import React from "react";
import Container from "../Container";
import Navbar from "../navbar/Navbar";
import AppLayout from "./AppLayout";
type Props = {
  title?: string;
  navbar?: React.ReactChild;
  children?: JSX.Element | JSX.Element[];
};
const NavbarLayout: React.FC<Props> = ({ children }) => {
  return (
    <AppLayout navbar={<Navbar />}>
      <Container my="2rem">{children}</Container>
    </AppLayout>
  );
};

export default NavbarLayout;
