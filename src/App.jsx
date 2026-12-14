import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import SkipLink from './components/layout/SkipLink.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Features from './components/sections/Features.jsx';
import HowItWorks from './components/sections/HowItWorks.jsx';
import Screens from './components/sections/Screens.jsx';
import Why from './components/sections/Why.jsx';
import Audience from './components/sections/Audience.jsx';
import Founder from './components/sections/Founder.jsx';
import Trust from './components/sections/Trust.jsx';
import Faq from './components/sections/Faq.jsx';
import FinalCta from './components/sections/FinalCta.jsx';
import MobileAction from './components/layout/MobileAction.jsx';
import SectionMotion from './components/layout/SectionMotion.jsx';

export default function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Screens />
        <About />
        <Features />
        <HowItWorks />
        <Why />
        <Audience />
        <Founder />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileAction />
      <SectionMotion />
    </>
  );
}
