import styled from "styled-components";
import Card from "./Card";

export const Card1 = styled(Card)`
  position: relative;
  padding: 1.5rem 1.75rem;
  @media only screen and (max-width: 678px) {
    width: 100%;
    padding-right: 1.5rem;
  }
`;

export const Card2 = styled(Card)`
  position: relative;
  padding: 1rem 1.75rem;
  @media only screen and (max-width: 678px) {
    width: 100%;
    padding-right: 1.5rem;
    
  }
`;

export const Card3 = styled(Card)`
  position: relative;
   @media only screen and (max-width: 678px) {
    width: 100%;
     
  }
`;
