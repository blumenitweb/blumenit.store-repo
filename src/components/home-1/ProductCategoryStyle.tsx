import styled from "styled-components";
import { getTheme } from "../../utils/utils";
import Box from "../Box";

type StyledProductCategoryProps = {
  onClick: any;
};

const StyledProductCategory = styled(Box) <StyledProductCategoryProps>`
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  cursor: pointer;
  min-width: 240px;
  border-radius: 5px;

  &:hover {
    box-shadow: ${getTheme("shadows.4")};
  }

  .product-category-title {
    font-size: 17px;
    font-weight: 600;
    text-transform: capitalize;
    margin-left: 1.5rem;
  }

  .show-all {
    font-size: 16px;
    width: 100%;
    text-align: center;
  }
`;


export default StyledProductCategory;

export const StyledSection1 = styled.div`
 .banner4{
  margin-left:310px;
  height:100px ;
 }

 .chooseComp{

  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;  
  overflow: hidden;

  @media only screen and (max-width: 415px) {
    display: none;
 }
}


 .banner5{
  display: flex;
    gap:10px ;
   width:100%;
   flexWrap: wrap;
   justify-content: space-between;


 }
 

 @media only screen and (max-width: 900px) {
  .banner4{
    margin-left:0px;
    margin-top:-18px;
     
   }

   .banner5{
 
     width:103%;
   
  
  
   }
    

  
}

  


   .posterimg{
    width: 120%;
  }
  .compareitem2{
    height: 90%;
    width: 120%;
    border-radius: 5px;
    align-items: center;
    text-align: center;
    background-color: #FFCC3A;
  }
  .compareitem3{
    height: 90%;
    width: 110%;
    border-radius: 5px;
    align-items: center;
    text-align: center;
    background-color: #FFCC3A;
  }
  .buttoncompare{
    background-color: #F26623;
    border-radius: 5px;
    padding: 1px;
    color: #ffff;
    margin: 0 10px;
    font-size: 10px;
  }
  .buttoncompare1{
    background-color: #F26623;
    border-radius: 5px;
    padding: 3px;
    color: #ffff;
    margin-top: 5px;
    margin: 0 25px;
  }
  .searchinputbox{
    width: 100%;
    height: 36px;
  }
  .searchinputbox1{
    width: 100%;
    height: 31px;
  }
  @media only screen and (max-width: 440px){
    .compareitem2{
      height: 90%;
    }
  }
  
  @media only screen and (min-width: 520px){
    .compareitem2{
      display: none;
    }
    
  }
  @media only screen and (max-width: 520px){
    .compareitem3{
      display: none;
    }
    
  }
  @media only screen and (max-width: 1140px){
    .posterimg{
      width: 100%;
      margin-right: -10%;
    }
    
  }
  @media only screen and (max-width: 700px){
    .posterimg{
      width: 120%;
      margin-right: -0%;
      margin-left: -10%;
      
    }
    .imgalign{
      margin: 0;
      padding: 0;
    }
    
  }
  // @media only screen and (max-width: 1330px){
  //   .imgalign{
  //     margin-top: 6rem;
  //   } 
  // }
  
  @media only screen and (max-width: 1025px){
    margin-bottom: 150px;

    .compareitem1{
      height: 95%;
      width: 120%;
      border-radius: 5px;
      align-items: center;
      text-align: center;
      background-color: #FFCC3A;
    }
    // .compareitem{
    //   display: none;
    // }
  }

  // @media only screen and (min-width: 1200px){
  //   .compareitem1{
  //     display: none;
  //   }
  // }

  // @media only screen and (max-width: 768px){
  //   .imgalign{
  //     margin-top: 4rem;
  //   }
    
  // }
  // @media only screen and (max-width: 900px){
  //   .gridnone{
  //     display: none;
  //   }
  // }
  // @media only screen and (max-width: 700px){
    
  // }
`;