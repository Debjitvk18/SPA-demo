
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import ImageGrid from './components/ImageGrid';
import ServicesAccordion from './components/ServicesAccordion';
import SalonStory from './components/SalonStory';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import StyleNotes from './components/StyleNotes';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />

      <main>
        <Hero />
        <Introduction />
        <ImageGrid />
        <ServicesAccordion />
        <SalonStory />
        <WhyUs />
        <Testimonials />
        <StyleNotes />
        <FAQ />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
