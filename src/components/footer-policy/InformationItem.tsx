import React, { useEffect, useState } from "react";
import Spinner from "@component/Spinner";
import Card from "@component/Card";
import Typography from "../Typography";
import styled from "styled-components";
// import { useRouter } from "next/router";
import { API_BASE_URL } from "pages/api/hello";
 const InformationItem: React.FC = () => {

  const [information, setInformation] = useState<any>({});
  const [loading, setLoading] = useState(true);

    // const router = useRouter();
    // const { id } = router.query;

    
  
    const callApis = async () => {
        try {
          const [informationIte] = await Promise.all([
            fetch(`${API_BASE_URL}/footer-data/`),
          ]);
      
          const data: any = await informationIte.json();    
          const obj = data?.info_pages?.find(item => item.id == 2);      
          if (obj) {
            setLoading(false);
            setInformation(obj);
          }
         } catch (error) {
          console.log(error);
        }
      };
      
      useEffect(() => {
        callApis();
      }, []);

  if (loading) return<Typography  style={{display:"flex",justifyContent:"center"}}>
    <Spinner />
  </Typography> 
  return (

    
    <Information>
      <Typography
        className="termDescription termTitle"
        fontSize={30}
        fontWeight="bold"
        color="#000000"
      >
      {information?.title}
      </Typography>
      <Card mt={3} py={4} className="termDescription">
        <Typography dangerouslySetInnerHTML={{ __html: information?.content && information?.content.trim() }}>

        </Typography>
        
      </Card>
    </Information>
  );
};

export const Information = styled.div`
  .termDescription {
    padding-left: 40px;
    padding-right: 40px;
  }

  @media (max-width: 426px) {
    .termDescription {
      padding-left: 10px;
      padding-right: 10px;
    }

    .termTitle {
      font-size: 22px;
    }
  }
`;

export default InformationItem;
