
import AboutSection from "@/Components/AboutSection/AboutSection";
import About from "@/Components/AboutSection/About";
import Blog from "@/Components/Blog/Blog";
import CorePoints from "@/Components/CorePoints/CorePoints";
import Footer from "@/Components/Footer/Footer";
import Header from "@/Components/Header/Header";
import Hero from "@/components/Hero/Hero";

import CoreValues from "@/Components/CoreValues/CoreValues";
import ServiceDetail from "@/Components/ServiceDetail/ServiceDetail";
import ServiceDetail2 from "@/Components/ServiceDetail/ServiceDetail2";
import ServiceDetail3 from "@/Components/ServiceDetail/ServiceDetail3";
import ServiceDetail4 from "@/Components/ServiceDetail/ServiceDetail4";
import ServiceDetail5 from "@/Components/ServiceDetail/ServiceDetail5";
import ServiceDetail6 from "@/Components/ServiceDetail/ServiceDetail6";
import ServiceDetail7 from "@/Components/ServiceDetail/ServiceDetail7";
import Collaboration from "@/Components/Collaboration/Collaboration";


// import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header/>
      <Hero />
      <AboutSection />
      <CoreValues/>
      <ServiceDetail/>
      <ServiceDetail2/>
      <ServiceDetail3/>
      <ServiceDetail4/>
      <ServiceDetail5/>
      <ServiceDetail6/>
      {/* <ServiceDetail7/> */}
      {/* <About/> */}
      {/* <CorePoints/> */}
      <Collaboration/>
     
    
         <Blog/>
         
      <Footer/>
    </>
  );
}