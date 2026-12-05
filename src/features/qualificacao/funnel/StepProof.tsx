import { ArrowRight } from 'lucide-react';
import videoEzequias from '../../../assets/videos/video-ezequias.mp4';
import ProofVideo from '../ProofVideo';
import { funnelCopy } from '../copy';

type StepProofProps = { onSubmit: () => void };

export default function StepProof({ onSubmit }: StepProofProps) {
  return (
    <div className="qa-step-enter">
      <h1 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">{funnelCopy.prova.title}</h1>
      <p className="mt-3 text-sm text-[var(--qa-muted)]">{funnelCopy.prova.support}</p>

      <div className="mt-8 flex justify-center">
        <ProofVideo
          src={videoEzequias}
          label="Depoimento de representante"
          className="aspect-[9/16] w-full max-w-[240px]"
        />
      </div>
      <p className="mt-4 text-center text-xs text-[var(--qa-muted)]">{funnelCopy.prova.caption}</p>

      <button type="button" onClick={onSubmit} className="qa-btn qa-btn-primary mt-8 w-full">
        {funnelCopy.prova.button}
        <ArrowRight className="qa-btn-arrow h-4 w-4" />
      </button>
    </div>
  );
}
