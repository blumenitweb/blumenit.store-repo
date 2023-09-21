import { deviceSize } from "@utils/constants";
import { CarouselProvider, CarouselProviderProps } from "pure-react-carousel";
import styled from "styled-components";
// import { getTheme } from "../../utils/utils";

type StyledCarouselProps = {
  showDots?: boolean;
  showArrowOnHover?: boolean;
  dotColor?: string;
  dotGroupMarginTop?: string;
  spacing?: string;
};

export const StyledCarousel = styled(
  ({
    spacing,
    showDots,
    showArrowOnHover,
    dotGroupMarginTop,
    dotColor,
    ...props
  }: CarouselProviderProps & StyledCarouselProps) => (
    <CarouselProvider {...props} />
  )
)`
  position: relative;
  min-width: 0px;

  .custom-slider {
    margin-left: calc(-1 * ${({ spacing }) => spacing || "0px"} / 2);
    margin-right: calc(-1 * ${({ spacing }) => spacing || "0px"} / 2);
  }

  .carousel__inner-slide {
    margin: auto;
    width: calc(100% - ${({ spacing }) => spacing || "0px"});
  }

  .arrow-button {
    position: absolute;
    top: calc(
      50% - ${(props) => (props.showDots ? props.dotGroupMarginTop : "0px")}
    );
    transform: translateY(-50%);
    box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.1);
  }

  .right-arrow-class {
    right: -22px;
  }

  .left-arrow-class {
    left: -22px;
  }

  ${(props) =>
    props.showArrowOnHover
      ? `
  [class*="arrow-class"] {
    display: none;
  }

  :hover {
    [class*="arrow-class"] {
      display: unset;
    }
  }

  @media only screen and (max-width: ${deviceSize.sm}px) {
    [class*="arrow-class"] {
      display: block;
    }
  }
  `
      : ""}

  @media only screen and (max-width: 1330px) {
    .right-arrow-class {
      right: 0px;
    }
    .left-arrow-class {
      left: 0px;
    }
  }

  .custom-dot {
    display: flex;
    margin-left: 85%;
    margin-top: -4%;
  }

  .dot {
    position: relative;
    height: 8px;
    width: 20px;
    border-radius: 20px;
    margin: 0.25rem;
    margin-bottom: 30px;
    background-color: ${(props) => props.dotColor || "#e0e0e0"};
    cursor: pointer;
  }
  .dot:after {
    position: absolute;
    content: " ";
    height: 8px;
    width: 20px;
    top: 50%;
    left: 50%;
    border-radius: 20px;
    transform: translate(-50%, -50%) scaleX(0);
    background: #deb328;
  }
  .dot-active:after {
    transform: translate(-50%, -50%) scaleX(1);
  }

  @media only screen and (max-width: 1330px) {
    .custom-dot {
      margin-left: 80%;
       margin-bottom: 20px;
       margin-top:-5%;
    }
    .dot {
      margin: 0.25rem;
      margin-bottom: 30px;
      width: 30px;

    }
    .dot:after {
      height: 8px;
      width: 30px;
    }
  }

 @media only screen and (max-width: 800px) {
 
  .custom-dot {
    margin-left: 75%;
    margin-top: -8%;
    margin-bottom: 20px;
  }
  .dot {
    margin: 0.25rem;
    margin-bottom: 30px;
    width: 30px;

  }
  .dot:after {
    height: 8px;
    width: 20px;
  }
}



@media only screen and (max-width: 400px) {
 
  .custom-dot {
     margin-top: -14%;
   }
  
}


`;
