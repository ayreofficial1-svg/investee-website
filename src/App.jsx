import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import SkipLink from './components/layout/SkipLink.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Features from './components/sections/Features.jsx';
import HowItWorks from './components/sections/HowItWorks.jsx';
import Screens from './components/sections/Screens.jsx';
import Why from './components/sections/Why.jsx';
import Trust from './components/sections/Trust.jsx';
import Access from './components/sections/Access.jsx';
import Faq from './components/sections/Faq.jsx';
import FinalCta from './components/sections/FinalCta.jsx';

// Home page: all 12 sections of the plan's Section 5.2, in order (header and footer wrap <main>).
export default function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <Screens />
        <Why />
        <Trust />
        <Access />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
