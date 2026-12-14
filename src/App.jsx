import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import SkipLink from './components/layout/SkipLink.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Features from './components/sections/Features.jsx';
import HowItWorks from './components/sections/HowItWorks.jsx';
import Screens from './components/sections/Screens.jsx';
import Why from './components/sections/Why.jsx';

// Home page composition in the plan's Section 5.2 order. Trust, Access, FAQ and Final CTA arrive in Phase 4.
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
        {/* Zero-height anchors so footer links resolve until the Phase 4 sections exist. */}
        <div id="trust" />
        <div id="access" />
        <div id="faq" />
      </main>
      <Footer />
    </>
  );
}
