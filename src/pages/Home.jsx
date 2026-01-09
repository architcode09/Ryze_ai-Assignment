import Hero from "../components/homepage/Hero";
import Brands from "../components/homepage/Brands";
import Features from "../components/homepage/Features";
import Integrations from "../components/homepage/Integrations";
import Stats from "../components/homepage/Stats";
import Pricing from "../components/homepage/Pricing";
import Testimonials from "../components/homepage/Testimonials";
import CTA from "../components/homepage/CTA";
import ProductShowcase from "../components/homepage/ProductShowcase";
import WallOfLove from "../components/homepage/WallOfLove";
import FooterHero from "../components/layout/FooterHero";



export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <Features />
      <ProductShowcase /> 
      <Integrations />
      <Stats />
      <Pricing />
      <Testimonials />
      <WallOfLove />
      <CTA />
      
    </>
  );
}
