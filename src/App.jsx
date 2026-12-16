import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import SkipLink from './components/layout/SkipLink.jsx';
import Hero from './components/sections/Hero.jsx';
import Features from './components/sections/Features.jsx';
import HowItWorks from './components/sections/HowItWorks.jsx';
import Screens from './components/sections/Screens.jsx';
import Why from './components/sections/Why.jsx';
import Founder from './components/sections/Founder.jsx';
import Trust from './components/sections/Trust.jsx';
import Faq from './components/sections/Faq.jsx';
import FinalCta from './components/sections/FinalCta.jsx';
import SectionMotion from './components/layout/SectionMotion.jsx';
import useMobile from './lib/useMobile.js';

export default function App() {
  const mobile = useMobile();

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        {!mobile && <Features />}
        <Screens />
        <HowItWorks />
        <Why />
        {!mobile && <Founder />}
        {mobile ? <FinalCta /> : <Trust />}
        <Faq />
        {mobile ? <Trust /> : <FinalCta />}
      </main>
      <Footer />
      <SectionMotion />
    </>
  );
}
