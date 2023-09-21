import Box from "@component/Box";
import Card from "@component/Card";
import FlexBox from "@component/FlexBox";
 // import Image from "@component/Image";
 import Typography from "@component/Typography";
// import Typography, { H3, SemiSpan, Small } from "@component/Typography";
import NextImage from "next/image";
import Link from "next/link";
import React from "react";
import { CategoriesProps, SubCategoryProps } from "@redux/types/apiProps";
import { StyledMegaMenu1 } from "./MegaMenuStyle";

// interface Image {
//   imgUrl: string;
//   href: string;
// }

// interface SubCategory {
//   title: string;
//   href: string;
// }

// interface Category {
//   title: string;
//   href?: string;
//   subCategories: SubCategory[];
// }

// interface MegaMenu {
//   categories: Category[];
//   rightImage?: Image;
// }

interface MegaMenuProps {
  sub?: SubCategoryProps[];
  cat?: CategoriesProps;
  minWidth?: string;
  height?: any;
}

const MegaMenu3: React.FC<MegaMenuProps> = ({
  sub,
  cat,
   // height,
}) => {

  return sub ? (
    <StyledMegaMenu1 className="mega-menu">
      <Card ml="1rem" minWidth= "450px" height="510px"  boxShadow="regular" >
        <FlexBox px="2rem" py="0.875rem">
          <Box flex="1 1 0">
            <Typography container spacing={4}>
              

            <Typography style={{marginBottom:"5px"}} className="catTitle">{cat?.title}</Typography>
             
            <Typography style={{overflow:"auto", height:"455px"}}>
                 {sub?.map((item, ind) => (
                 <a className="title-link" href={`/category?id=${item.id}&type=sub&page=1`}>
                  <Typography style={{display:"flex" }} item   key={ind}>
                  
                  <img style={{marginRight:"10px"}} width="7%" height="10%" src={item?.icon} alt="" />

                    {item.title} 
                     
                  
                 
                </Typography></a>
              ))}
              </Typography>
             
            </Typography>
          </Box>
          
          {cat?.cover && (
            <Link href='/'>
              <a>
                <Box position="relative" width="153px" height="100%">
                  <NextImage
                    src={cat.cover && cat.cover}
                    layout="fill"
                    objectFit="contain"
                  />
                </Box>
              </a>
            </Link>
          )}
        </FlexBox>

       
      </Card>
    </StyledMegaMenu1>
  ) : null;
};

MegaMenu3.defaultProps = {
  minWidth: "760px",
};

export default MegaMenu3;
