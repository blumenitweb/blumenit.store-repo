import Image from "@component/Image";
import Typography from "@component/Typography";
import Link from "next/dist/client/link";
import React from "react";
import Icon from "../../icon/Icon";
import { StyledCategoryMenuItem } from "./CategoryMenuItemStyle";

interface CategoryMenuItemProps {
  icon?: string;
  title: string;
  caret?: boolean;
  children?: JSX.Element | JSX.Element[];
  href: string;
}

const CategoryMenuItem: React.FC<CategoryMenuItemProps> = ({
  icon,
  title,
  caret,
  children,
  href,
}) => {
  return (
    <StyledCategoryMenuItem>
      <Link href={href}>
        <div className="category-dropdown-link">
          {icon && <Image src={icon} alt={title} width={28} height={28} />}
          <span className="title">{title}</span>
          {caret && <Icon variant="small">chevron-right</Icon>}
          
        </div>     
      </Link>
      <Typography  style={{borderBottom:"1px solid #E2E5EC",  margin:" 0px 1rem"}}> </Typography>
 
      {children}
    </StyledCategoryMenuItem>
  );
};

CategoryMenuItem.defaultProps = {
  caret: true,
};

export default CategoryMenuItem;
