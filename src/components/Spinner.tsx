import styled, { css, keyframes } from "styled-components";

const rotate = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  width: 24px;
  height: 24px;
  border: 4px solid ${props => props.theme.primary}; /* Assuming "primary" is a valid color variable from your theme */
  border-top: 3px solid white;
  border-radius: 50%;
  transition-property: transform;
  animation: ${rotate} 1.2s infinite linear;
`;

export default Spinner;
