import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturesStrip from '../components/FeaturesStrip';
import Principles from '../components/Principles';
import Meals from '../components/Meals';
import Calculator from '../components/Calculator';
import Tips from '../components/Tips';
import WeeklyPlan from '../components/WeeklyPlan';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturesStrip />
        <Principles />
        <Meals />
        <Calculator />
        <Tips />
        <WeeklyPlan />
        <CTASection />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
