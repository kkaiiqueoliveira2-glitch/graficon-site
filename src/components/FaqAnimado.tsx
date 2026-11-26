import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PerguntarIA from "@/components/PerguntarIA";

/**
 * FAQ animado da home (.faqv-* em index.css) em versão reaproveitável, para as
 * páginas internas terem o mesmo efeito: palavras do título entram desfocadas
 * uma a uma e as perguntas sobem em sequência quando a seção aparece.
 */
type Props = {
  titulo: string;
  descricao?: ReactNode;
  itens: { q: string; a: string }[];
  promptIA?: string;
  origemIA?: string;
};

const FaqAnimado = ({ titulo, descricao, itens, promptIA, origemIA }: Props) => {
  const secao = useRef<HTMLElement>(null);
  const [estado, setEstado] = useState<"" | "armado" | "visto">("");

  useEffect(() => {
    const el = secao.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEstado("armado");
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setEstado("visto");
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={secao} className="faqv-secao" data-estado={estado}>
      <div className="container max-w-3xl">
        <h2 className="faqv-titulo">
          {titulo.split(" ").map((palavra, i) => (
            <span key={i} className="faqv-palavra" style={{ "--i": i } as CSSProperties}>
              {palavra}
            </span>
          ))}
        </h2>

        {descricao && <p className="faqv-descricao">{descricao}</p>}

        <Accordion type="single" collapsible className="faqv-lista">
          {itens.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="faqv-item"
              style={{ "--i": i } as CSSProperties}
            >
              <AccordionTrigger className="faqv-pergunta">{f.q}</AccordionTrigger>
              <AccordionContent className="faqv-resposta">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {promptIA && origemIA && (
          <div className="faqv-ia">
            <PerguntarIA prompt={promptIA} origem={origemIA} />
          </div>
        )}
      </div>
    </section>
  );
};

export default FaqAnimado;
