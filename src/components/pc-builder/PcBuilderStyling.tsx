import styled from "@emotion/styled"
export const Header = styled.div`

padding:25px;
.chooseButton1{
    hover-effect: true;
    cursor:pointer;
}

.chooseButton{
    margin-left:15px;
    margin-right:15px;
    hover-effect: true;
    cursor:pointer;

}

@media screen and (max-width: 750px) {
    .chooseButton{
        margin-left:0px;
        margin-right:0px;
    
    }
`

export const Header2 = styled.div`

padding:0 25px 0 25px;

.chooseButton{
    margin-left:15px;
    margin-right:15px;
    hover-effect: true;
    cursor:pointer;

}

@media screen and (max-width: 750px) {
    .chooseButton{
        margin-left:0px;
        margin-right:0px; 
    }
  }
`

export const HeaderIcon = styled.div`

    text-align:center;
    padding: 0px 15px 0px 15px ;
    border-right: 1px solid lightGray;
    hover-effect: true;
    cursor:pointer;


    @media screen and (max-width: 750px) {
        padding: 0px 5px 0px 5px ;

      }

`


export const HeaderButton = styled.button`

 padding:10px;
 margin-right:10px;
 border:none;
 border-radius:6px;
 color:#ffff;
 background-color:#234A9B;
 hover-effect: true;
 cursor:pointer;



`
export const HeaderButton1 = styled.button`

 padding:10px;
  border:none;
 border-radius:6px;
 color:#ffff;
hover-effect: true;
 cursor:pointer;
 background-color:#ffff;
 


`

