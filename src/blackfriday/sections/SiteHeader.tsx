import LogoEixoBranca from '../../assets/img/logo-eixo-branca.png';
import { Button } from '../ui';
import { scrollToForm, WHATSAPP_URL } from '../config';

/** 4.1 — Logo oficial da Eixo no topo, com atalho para a vaga. */
export default function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4">
      <img src={LogoEixoBranca} alt="Eixo Consórcios" className="h-8 w-auto sm:h-10" />
      <div className="flex items-center gap-2">
        {WHATSAPP_URL && (
          <Button
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            className="min-h-[42px] px-4 py-2.5 text-xs sm:text-sm"
          >
            WhatsApp
          </Button>
        )}
        <Button onClick={scrollToForm} className="min-h-[42px] px-4 py-2.5 text-xs sm:text-sm">
          Garantir minha vaga
        </Button>
      </div>
    </header>
  );
}
