import { Link } from 'react-router-dom';
import './qualificacao.css';

type LegalPageProps = { kind: 'privacidade' | 'termos' };

const TITLES: Record<LegalPageProps['kind'], string> = {
  privacidade: 'Política de Privacidade',
  termos: 'Termos de Uso',
};

export default function LegalPage({ kind }: LegalPageProps) {
  return (
    <div className="qa-scope min-h-screen">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Link
          to="/qualificacao"
          className="qa-focus-ring rounded text-sm text-[var(--qa-gold-200)] underline"
        >
          Voltar
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">{TITLES[kind]}</h1>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--qa-muted)]">
          <p>[PREENCHER PELO JURÍDICO]</p>
          <p>
            Documento pendente de redação e revisão jurídica. O conteúdo final deve cobrir coleta e
            tratamento de dados pessoais (LGPD), finalidade do contato comercial, direitos do
            titular e canal de atendimento.
          </p>
        </div>
      </div>
    </div>
  );
}
