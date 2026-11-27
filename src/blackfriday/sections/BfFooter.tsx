import { Shield } from 'lucide-react';
import LogoEixoBranca from '../../assets/img/logo-eixo-branca.png';
import { TERM_URL } from '../config';

/** 5.12 — Rodapé. */
export default function BfFooter() {
  return (
    <footer className="border-t border-[rgba(201,162,39,0.25)] bg-black px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <img src={LogoEixoBranca} alt="Eixo Consórcios" className="h-10 w-auto" />
            <p className="mt-5 text-sm leading-relaxed text-[#b8b8b8]">
              Estrutura profissional para representantes de consórcio que querem previsibilidade de leads e
              crescimento sustentável.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#e8c766]">Contato</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#b8b8b8]">
              <li>Razão social: [definir]</li>
              <li>CNPJ: [definir]</li>
              <li>E-mail: [definir]</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#e8c766]">Legal</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="/politica-de-privacidade" className="text-[#b8b8b8] transition-colors hover:text-white">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="/termos-de-uso" className="text-[#b8b8b8] transition-colors hover:text-white">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a
                  href={TERM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#b8b8b8] transition-colors hover:text-white"
                >
                  Termo de Compromisso
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-start gap-3 border-t border-[rgba(201,162,39,0.2)] pt-6">
          <Shield className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#e8c766]" />
          <p className="text-xs leading-relaxed text-[#8f8f8f]">
            A Eixo é a administradora responsável pelos grupos de consórcio. Esta é uma landing page de captação
            para representantes. Resultados não são garantidos e dependem de mercado, oferta e dedicação.
            © {new Date().getFullYear()} Eixo Consórcios. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
