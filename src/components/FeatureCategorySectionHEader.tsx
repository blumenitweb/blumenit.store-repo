// import Link from "next/link";
import React from "react";
// import FlexBox from "./FlexBox";
// import Icon from "./icon/Icon";
import { H2, 
  // SemiSpan 
} from "./Typography";

export interface FeatureCategorySectionHEader {
  title?: string;
}

const FeatureCategorySectionHEader: React.FC<FeatureCategorySectionHEader> = ({
  title,
}) => {
  return <H2>{title}</H2>;
};

export default FeatureCategorySectionHEader;
