// import navigations from "@data/navigations";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
// import { useDispatch } from "react-redux";
import {
  selectCategoryList,
  storeCategoryList,
} from "@redux/reducers/categoryReducer";
import CategoryMenuItem from "./category-menu-item/CategoryMenuItem";
import { StyledCategoryDropdown } from "./CategoryDropdownStyle";

import MegaMenu3 from "./mega-menu/MegaMenu3";

import { API_BASE_URL } from "pages/api/hello";
import { CategoriesProps } from "@redux/types/apiProps";
// import Typography from "@component/Typography";
import Styled from "styled-components";
import { useAppSelector } from "@redux/hooks";
export interface CategoryDropdownProps {
  open: boolean;
  position?: "absolute" | "relative";
}

const CategoryDropdown: React.FC<CategoryDropdownProps> = ({
  open,
  position,
}) => {
  // const callApis = async () => {
  //   try {
  //     const [resCate] = await Promise.all([
  //       fetch(`${API_BASE_URL}/store-category-list/`),
  //     ]);

  //     const dataCate: CategoriesProps[] = await resCate.json();
  //     dispatch(storeCategoryList(dataCate));
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   callApis();
  // }, []);

  const categoryList = useAppSelector(selectCategoryList);
  const dispatch = useDispatch();

  var height_par_category_10px = 0;
  if (categoryList) {
    categoryList.forEach((item) => {
      if (item.sub_category) {
        height_par_category_10px += 41.5;
      }
    });
  }

  return (
  

       <StyledCategoryDropdown open={open} position={position}> 
        <Overflow>
      {categoryList?.map((item) => {
        // let MegaMenu = megaMenu[item.sub_category];

        return (
          <CategoryMenuItem
            title={item.title}
            href={`/${item.slug}`}

            

            icon={item.icon && item.icon}
            caret={!!item.sub_category}
            key={item.title}
          >
            {item.sub_category && (
              <MegaMenu3
                sub={item.sub_category}
                cat={item}
                height={height_par_category_10px}
              />
            )}
          </CategoryMenuItem>
        );
      })} 
      </Overflow>
    </StyledCategoryDropdown>
  
   
   );
};

CategoryDropdown.defaultProps = {
  position: "absolute",
};

export const Overflow = Styled.div`
  // overflow-x: auto;
  // height: 500px;
  max-height:700px;

 

 

`

export default CategoryDropdown;
