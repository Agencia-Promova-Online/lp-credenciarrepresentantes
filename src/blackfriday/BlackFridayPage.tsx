import { useEffect, useState } from 'react';
import type { PlanId } from './config';
import { Marquee } from './ui';
import './blackfriday.css';
import UrgencyBar from './sections/UrgencyBar';
import SiteHeader from './sections/SiteHeader';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import Method from './sections/Method';
import Results from './sections/Results';
import Testimonials from './sections/Testimonials';
import Included from './sections/Included';
import Offer from './sections/Offer';
import HowItWorks from './sections/HowItWorks';
import QualificationForm from './sections/QualificationForm';
import Faq from './sections/Faq';
import FinalCta from './sections/FinalCta';
import BfFooter from './sections/BfFooter';
import SocialProofToasts from './SocialProofToasts';

const MARQUEE_ITEMS = ['Black Friday 2026', 'R$ 800 no primeiro mês', 'Vagas limitadas'];

/** Landing page Black Friday Eixo Representantes — rota /black. */
export default function BlackFridayPage() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('trimestral');

  useEffect(() => {
    const previous = document.title;
    document.title = 'Black Friday Eixo Representantes — Estrutura por R$ 800 no 1º mês';
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="bf-scope min-h-screen">
      <UrgencyBar />
      <SiteHeader />
      <Hero />

      <div className="relative -mt-2 overflow-hidden py-10">
        <div className="-mx-6">
          <Marquee items={MARQUEE_ITEMS} tilt={2.5} duration={52} />
        </div>
      </div>

      <Problem />
      <Method />
      <Results />
      <Testimonials />
      <Included />

      <div className="relative overflow-hidden bg-[#f7f5f0] py-10">
        <div className="-mx-6">
          <Marquee items={MARQUEE_ITEMS} tilt={-2.5} duration={58} reverse />
        </div>
      </div>

      <Offer selectedPlan={selectedPlan} onSelectPlan={setSelectedPlan} />
      <HowItWorks />
      <QualificationForm selectedPlan={selectedPlan} onChangePlan={setSelectedPlan} />
      <Faq />
      <FinalCta />
      <BfFooter />

      <SocialProofToasts />
    </div>
  );
}
