import { Link } from 'react-router-dom';
import { footerCopy } from '../copy';

export default function IntroFooter() {
  return (
    <footer className="relative z-30 border-t border-white/10 px-6 py-12">
      <div className="mx-auto max-w-5xl space-y-4 text-center text-xs text-[var(--qa-muted)]">
        <p>{footerCopy.rights}</p>
        <p>{footerCopy.legal}</p>
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link to="/privacidade" className="underline transition-colors hover:text-[var(--qa-gold-200)]">
            {footerCopy.privacy}
          </Link>
          <Link to="/termos" className="underline transition-colors hover:text-[var(--qa-gold-200)]">
            {footerCopy.terms}
          </Link>
        </p>
        <p className="mx-auto max-w-2xl leading-relaxed">{footerCopy.disclaimer}</p>
        <p>{footerCopy.metaNotice}</p>
      </div>
    </footer>
  );
}
