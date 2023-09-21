
import AboutUs from "@component/About/About";
import React,{useState,useEffect} from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import { API_BASE_URL } from "pages/api/hello";
import Spinner from "@component/Spinner";
import Typography from "@component/Typography";
const About = () => {

  const [data, setData] = React.useState<any>([]);  
    const [loading, setLoading] = useState(true);
  
    const callApis = async () => {
      try {
        const [aboutUs] = await Promise.all([
          fetch(`${API_BASE_URL}/about-us/`),
        ]);
  
         const data: any = await aboutUs.json();
         setData(data[0]);
         setLoading(false);
  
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
    <div>
      <AboutUs data={data}/>

    </div>
  );
};

About.layout = NavbarLayout;

export default About;
