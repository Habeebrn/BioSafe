


// export const metadata = {
//   title: "About MotoGloss detailing Excellence",
//   description: "Learn about MotoGloss, and our journey in providing premium automotive care in Perinthalmanna.",
// };

import Header from "@/Components/Header/Header";
import AboutHero from "./AboutHero/AboutHero";

import Aboutabout from "./Aboutabout/Aboutabout";
import WhychoseAbout from "./WhychoseAbout/WhychoseAbout";
import ForOurClients from "./ForOurClients/ForOurClients";
import ForAssociatedPartners from "./ForAssociatedPartners/ForAssociatedPartners";
import Moto from "./Moto/Moto";
import Footer from "@/Components/Footer/Footer";
import Empowering from "./Empowering/Empowering";




export default function AboutPage() {
  return (
    <main>
      
      <Header/>
        <AboutHero/>
        <Aboutabout/>
        <Empowering/>
        <WhychoseAbout/>
        <ForOurClients/>
        <ForAssociatedPartners/>
        {/* <ForAssociatedPartners/> */}
      <Moto/>
      <Footer/>


  
     
    
    </main>
  );
}