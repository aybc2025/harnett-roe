import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import TuningBook from './components/TuningBook.jsx';
import CastingSequence from './components/CastingSequence.jsx';
import Commissioning from './components/Commissioning.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import { useSelectedCast } from './hooks/useSelectedCast.js';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js';

/**
 * Composition only. Every piece of logic lives in a hook, every piece of
 * markup in a component. If this file grows a condition, it belongs
 * somewhere else.
 */
export default function App() {
  const tuning = useSelectedCast();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero animate={!reducedMotion} />
        <TuningBook {...tuning} reducedMotion={reducedMotion} />
        <CastingSequence />
        <Commissioning />
      </main>
      <SiteFooter />
    </>
  );
}
