


// export const metadata = {
//   title: "About MotoGloss detailing Excellence",
//   description: "Learn about MotoGloss, and our journey in providing premium automotive care in Perinthalmanna.",
// };

import Header from "@/Components/Header/Header";

import Footer from "@/Components/Footer/Footer";
import ContactHero from "./ContactHero/ContactHero";
import ContactAbout from "./contactAbout/ContactAbout";
import ContactCategories from "./ContactCatogories/ContactCatogories";
import ContactFaq from "./ContactFaq/ContactFaq";
import ContactConnect from "./ContactConnect/ContactConnect";




export default function ContactUsPage() {
  return (
    <main>
      
      <Header/>

        <ContactHero/>
        <ContactAbout/>
        <ContactCategories/>
      <ContactFaq/>
      <ContactConnect/>

        
      <Footer/>


  
     
    
    </main>
  );
}