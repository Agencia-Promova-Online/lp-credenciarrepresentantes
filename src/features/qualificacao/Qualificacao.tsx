import { useEffect } from 'react';
import FunnelHeader from './funnel/FunnelHeader';
import StepChoice from './funnel/StepChoice';
import StepContact1 from './funnel/StepContact1';
import StepContact2 from './funnel/StepContact2';
import StepDecision from './funnel/StepDecision';
import StepProof from './funnel/StepProof';
import FloatingCta from './intro/FloatingCta';
import IntroAudience from './intro/IntroAudience';
import IntroDeliverables from './intro/IntroDeliverables';
import IntroFaq from './intro/IntroFaq';
import IntroFinalCta from './intro/IntroFinalCta';
import IntroFooter from './intro/IntroFooter';
import IntroHero from './intro/IntroHero';
import IntroNumbers from './intro/IntroNumbers';
import IntroPillars from './intro/IntroPillars';
import IntroProblem from './intro/IntroProblem';
import IntroTeam from './intro/IntroTeam';
import IntroTestimonials from './intro/IntroTestimonials';
import FullPageStack from './FullPageStack';
import { COVER_STEPS, STEPS, type Step } from './config';
import { captureAttribution, track } from './tracking';
import { useFunnel } from './useFunnel';
import './qualificacao.css';

export default function Qualificacao() {
  const {
    mode,
    start,
    back,
    stepIndex,
    step,
    answers,
    isSubmitting,
    submitError,
    total,
    selectOption,
    confirmDecision,
    declineDecision,
    submitContact1,
    advance,
    finish,
    introIndex,
    introDeparted,
    goToSection,
  } = useFunnel();

  useEffect(() => {
    captureAttribution();
    track('ViewContent');
    const previousTitle = document.title;
    document.title = 'Veja se a estrutura Eixo encaixa no seu momento';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const renderStep = (current: Step) => {
    if (current.kind === 'contact1') {
      return (
        <StepContact1
          initialName={answers.name}
          initialWhatsapp={answers.whatsapp}
          onSubmit={submitContact1}
        />
      );
    }
    if (current.kind === 'choice') {
      return (
        <StepChoice
          step={current}
          selected={answers[current.field]}
          disabled={isSubmitting}
          onSelect={(option) => void selectOption(current, option)}
        />
      );
    }
    if (current.kind === 'proof') return <StepProof onSubmit={advance} />;
    if (current.kind === 'decision') {
      return (
        <StepDecision
          answers={answers}
          isSubmitting={isSubmitting}
          onConfirm={confirmDecision}
          onDecline={() => void declineDecision()}
        />
      );
    }
    return (
      <StepContact2
        initial={{
          email: answers.email,
          cnpj: answers.cnpj,
          city: answers.city,
          state: answers.state,
        }}
        isSubmitting={isSubmitting}
        submitError={submitError}
        onSubmit={(patch) => void finish(patch)}
      />
    );
  };

  if (mode === 'funnel') {
    if (COVER_STEPS) {
      return (
        <div className="qa-scope">
          <FullPageStack index={stepIndex} gestures={false} showDots={false} flowMode="active">
            {STEPS.map((current, index) => (
              <div key={current.id}>
                <FunnelHeader
                  stepNumber={index + 1}
                  total={total}
                  progressLabel={'progressLabel' in current ? current.progressLabel : undefined}
                  onBack={back}
                />
                <main className="mx-auto max-w-3xl px-6 py-10 sm:py-16">{renderStep(current)}</main>
              </div>
            ))}
          </FullPageStack>
        </div>
      );
    }

    const progressLabel = 'progressLabel' in step ? step.progressLabel : undefined;

    return (
      <div className="qa-scope min-h-screen">
        <FunnelHeader
          stepNumber={stepIndex + 1}
          total={total}
          progressLabel={progressLabel}
          onBack={back}
        />
        <main className="mx-auto max-w-3xl px-6 py-10 sm:py-16">{renderStep(step)}</main>
      </div>
    );
  }

  return (
    <div className="qa-scope">
      <FullPageStack
        initialIndex={introIndex}
        onIndexChange={goToSection}
        floating={<FloatingCta onStart={start} />}
      >
        <IntroHero onStart={start} animateEntrance={!introDeparted} />
        <IntroNumbers />
        <IntroProblem />
        <IntroPillars />
        <IntroTestimonials />
        <IntroAudience />
        <IntroDeliverables />
        <IntroTeam />
        <IntroFaq />
        <div>
          <IntroFinalCta onStart={start} />
          <IntroFooter />
        </div>
      </FullPageStack>
    </div>
  );
}
feat(qualificacao): intro em full-page slide-over e cobertura nas etapas do funil