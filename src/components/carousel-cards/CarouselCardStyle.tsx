import styled from "styled-components";

export const StyledCarouselCard1 = styled.div`

.image-holder {
  width: 100%;
  height: 368px;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;

  @media only screen and (max-width: 568px) {
    height: auto;
     
  }

   
}


  text-align: left;
  margin-left: 280px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  // padding: 1rem 0 1rem 2rem;
  padding: 0rem 0 1rem 2rem;


  .title {
    font-size: 30px;
    line-height: 1.2;
    color: white;
    margin-top: 100px;
    margin-left: 30px;
  }

  .image-holder {
    position: relative;
    //   width: 50%;
    img {
      width: 150%;
      height: 100%;
    }
  }

  @media only screen and (max-width: 900px) {
    margin-left: 0px;
    padding-left: 0px;

    .title {
      font-size: 32px;
    }
  }

  @media only screen and (max-width: 425px) {
    .title {
      font-size: 16px;
    }
    .title + * {
      font-size: 13px;
    }
    .button-link {
      padding: 0.66rem 0.95rem;
      font-size: 13px;
      font-weight: normal;
    }
  }
`;
export const StyledCarouselCard1CAT = styled.div`



.image-holder {
  width: 100%;
  height: 368px;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;

  @media only screen and (max-width: 568px) {
    height: auto;
     
  }

}
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0 1rem 0rem;
  .title {
    font-size: 30px;
    line-height: 1.2;
    color: white;
    margin-top: 100px;
    margin-left: 30px;
  }
  .image-holder {
    position: relative;
    //   width: 50%;
    img {
      width: 150%;
      height: 100%;
    }
  }
  @media only screen and (max-width: 900px) {
    margin-left: 0px;
    padding-left: 0px;
    .title {
      font-size: 32px;
    }
  }
  @media only screen and (max-width: 425px) {
    .title {
      font-size: 16px;
    }
    .title + * {
      font-size: 13px;
    }
    .button-link {
      padding: 0.66rem 0.95rem;
      font-size: 13px;
    }
  }
`;
