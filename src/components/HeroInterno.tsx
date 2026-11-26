import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import CurvaSecao from "@/components/CurvaSecao";
import { PalavraGiratoria } from "@/components/ui/animated-hero";

/**
 * Hero das páginas internas no mesmo padrão da home (26/11/2026, pedido do
 * Kaique: "os outros são uma cópia fajuta"). Mesmo degradê, brilho, selo,
 * título em Poppins Black com destaque na Cor 3, entrada em sequência e a
 * curva com o fio da marca. O destaque pode ser fixo ou uma lista que gira
 * igual à da home.
 */
type Migalha = { label: string; to?: string };

type Props = {
  eyebrow: string;
  titulo: string;
  destaque?: string | string[];
  descricao?: ReactNode;
  migalhas?: Migalha[];
  children?: ReactNode;
  /** cor da seção logo abaixo, para a curva */
  corDestino?: string;
};

const HeroInterno = ({
  eyebrow,
  titulo,
  destaque,
  descricao,
  migalhas,
  children,
  corDestino = "hsl(0 0% 100%)",
}: Props) => (
  <section className="hero-graficon hero-interno">
    <div className="hero-graficon-brilho" aria-hidden="true" />

    <div className="container relative z-10 pb-24 pt-12 md:pb-28 md:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {migalhas && (
          <nav className="hero-entra mb-6 flex flex-wrap items-center justify-center gap-1 text-sm text-white/65" style={{ "--d": 0 } as React.CSSProperties}>
            {migalhas.map((m, i) => (
              <span key={i} className="inline-flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-4 w-4" aria-hidden />}
                {m.to ? (
                  <Link to={m.to} className="hover:text-white">{m.label}</Link>
                ) : (
                  <span className="text-white">{m.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <span className="hero-eyebrow hero-entra" style={{ "--d": 1 } as React.CSSProperties}>
          {eyebrow}
        </span>

        <h1 className="hero-graficon-titulo hero-interno-titulo hero-entra" style={{ "--d": 2 } as React.CSSProperties}>
          {titulo}
          {destaque &&
            (Array.isArray(destaque) ? (
              <PalavraGiratoria palavras={destaque} className="text-cyan" />
            ) : (
              <span className="block text-cyan">{destaque}</span>
            ))}
        </h1>

        {descricao && (
          <p className="hero-entra mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-white/85 md:mt-6 md:text-xl" style={{ "--d": 3 } as React.CSSProperties}>
            {descricao}
          </p>
        )}

        {children && (
          <div className="hero-entra mt-8 flex w-full flex-col items-center" style={{ "--d": 4 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </div>

    <CurvaSecao posicao="base" corDestino={corDestino} />
  </section>
);

export default HeroInterno;
