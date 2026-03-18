import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WaveDivider from './components/WaveDivider';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WaveDivider fillColor="text-gray-900" />
        <Features />
        <WaveDivider fillColor="text-gray-950" />
        <Pricing />
        <WaveDivider fillColor="text-gray-900" />
        <Faq />
        <WaveDivider fillColor="text-gray-950" />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
