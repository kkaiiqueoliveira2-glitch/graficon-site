import { useParams } from "react-router-dom";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import { usePageSEO } from "@/hooks/usePageSEO";
import { getServiceBySlug, services } from "@/data/services";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import HeroInterno from "@/components/HeroInterno";
import FaqAnimado from "@/components/FaqAnimado";
import { FeatureSteps, type Etapa } from "@/components/ui/feature-section";
import { ColorChangeCard } from "@/components/ui/color-change-card";
import FormularioOrcamento from "@/components/FormularioOrcamento";
import { trackMetaEvent } from "@/lib/metaPixel";
import { trackGoogleEvent } from "@/lib/gtagEvent";
import { miniatura } from "@/lib/miniatura";

const SITE_URL = "https://graficonrevestimento.com.br";
const WHATSAPP_NUMERO = "5511915291313";

/** As mesmas 4 etapas da seção "Como funciona" da home, com as mesmas fotos. */
const ETAPAS: Etapa[] = [
  {
    titulo: "Você manda a medida e a foto",
    texto:
      "Diâmetro, comprimento e uma foto da peça pelo WhatsApp. É o que permite avaliar o desgaste sem a peça sair do lugar.",
    img: "/card-analise.webp",
    alt: "Medição do diâmetro de um cilindro com paquímetro digital",
  },
  {
    titulo: "Avaliamos se dá para recuperar",
    texto:
      "Nem toda peça compensa. Quando não compensar, falamos, em vez de empurrar um serviço que não resolve.",
    img: miniatura("/services/svc-prova.webp", 720),
    srcSet: `${miniatura("/services/svc-prova.webp", 720)} 720w, ${miniatura("/services/svc-prova.webp", 1200)} 1200w`,
    alt: "Técnico conferindo a medida de um cilindro na bancada",
  },
  {
    titulo: "Você recebe um orçamento técnico",
    texto:
      "Em até 24 horas, com o escopo do que será feito e o prazo de entrega. Sem compromisso e sem valor genérico por telefone.",
    img: "/card-revestimento.webp",
    alt: "Superfície de um cilindro recuperado, com acabamento espelhado",
  },
  {
    titulo: "A peça é recuperada",
    texto:
      "Com o orçamento aprovado, a peça passa pelo serviço descrito nele e é conferida na medida e na dureza antes da entrega.",
    img: "/card-precisao.webp",
    alt: "Cilindro sendo usinado no torno",
  },
];

const ServicoDetalhe = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  usePageSEO({
    title: service ? service.seoTitle : "Serviço não encontrado | Graficon",
    description: service ? service.seoDescription : "Página não encontrada.",
    path: service ? `/servicos/${service.slug}` : "/servicos",
    type: "article",
    noindex: !service,
    image: service ? `${SITE_URL}${service.image}` : undefined,
    jsonLd: service
      ? { name: service.title, description: service.seoDescription }
      : undefined,
    faqItems: service
      ? service.faq.map((f) => ({ question: f.q, answer: f.a }))
      : [],
  });

  if (!service) {
    return <NotFound />;
  }

  // As duas últimas palavras do título vão para a Cor 3, como na home
  const palavras = service.title.split(" ");
  const corte = palavras.length >= 3 ? palavras.length - 2 : palavras.length - 1;
  const tituloBase = palavras.slice(0, corte).join(" ");
  const tituloDestaque = palavras.slice(corte).join(" ");

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  /**
   * Cada página abre o WhatsApp com uma frase própria, não com a genérica do
   * botão flutuante. Do lado da Gilda isso é a única pista de por onde o lead
   * entrou, e do lado do relatório é o que permite separar qual página converte.
   */
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
    service.waMensagem ??
      "Olá! Vim pelo site e gostaria de solicitar um orçamento."
  )}`;

  const registraWhatsApp = (posicao: string) => () => {
    const origem = `servico-${service.slug}-${posicao}`;
    trackMetaEvent("CliqueWhatsApp", { origem, botao: "Falar no WhatsApp" });
    trackGoogleEvent("clique_whatsapp", { origem });
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Serviços", item: `${SITE_URL}/o-que-fazemos` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${SITE_URL}/servicos/${service.slug}`,
      },
    ],
  };

  /**
   * Schema do serviço em si, separado do Article que o usePageSEO já injeta.
   *
   * O Article descreve "esta página é um texto sobre X"; o Service descreve
   * "a Graficon presta o serviço X, na região Y". É esse segundo que amarra o
   * serviço à entidade da empresa (via @id do LocalBusiness da home) e o que os
   * mecanismos de resposta usam pra dizer quem faz o quê.
   *
   * Sem preço: cada orçamento sai de análise técnica da peça, então declarar
   * faixa de valor aqui seria inventar dado.
   */
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/servicos/${service.slug}#servico`,
    name: service.title,
    description: service.seoDescription,
    url: `${SITE_URL}/servicos/${service.slug}`,
    serviceType: service.title,
    category: "Revestimento e recuperação de cilindros industriais",
    provider: { "@id": `${SITE_URL}/#empresa` },
    areaServed: [
      { "@type": "City", name: "São Paulo" },
      { "@type": "State", name: "São Paulo" },
      { "@type": "Country", name: "Brasil" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/servicos/${service.slug}`,
      servicePhone: "+55-11-91529-1313",
      availableLanguage: "Portuguese",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `O que inclui o serviço de ${service.title}`,
      itemListElement: service.bullets.map((b, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: { "@type": "Service", name: b },
      })),
    },
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero no padrão da home (26/11/2026): degradê, brilho, selo,
            Poppins Black com destaque na Cor 3, entrada em sequência e curva. */}
        <HeroInterno
          eyebrow="Qualidade industrial · +40 anos"
          titulo={tituloBase}
          destaque={tituloDestaque}
          descricao={service.description}
          migalhas={[
            { label: "Início", to: "/" },
            { label: "Serviços", to: "/o-que-fazemos" },
            { label: service.title },
          ]}
          corDestino={service.dores && service.dores.length > 0 ? "hsl(var(--muted))" : "hsl(0 0% 100%)"}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["+40 anos de profissão", "Diagnóstico técnico gratuito", "Avaliação pela foto"].map((t) => (
              <span key={t} className="contact-badge">
                <Check className="h-4 w-4 text-cyan" /> {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={registraWhatsApp("hero")}
              className="btn-wa w-full justify-center whitespace-nowrap px-5 py-4 text-[15px] uppercase tracking-normal sm:w-auto sm:px-8 sm:text-base sm:tracking-wide"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Falar no WhatsApp
            </a>
            <a href="#orcamento" className="btn-outline-white w-full text-base uppercase tracking-wide sm:w-auto">
              Mandar a medida da peça
            </a>
          </div>
          {/* Aviso de escopo onde o tráfego pago cai e clica antes de rolar */}
          <p className="mt-5 text-sm text-white/70">
            Atendemos indústrias e gráficas. Não fazemos peças automotivas, de moto ou decorativas.
          </p>
        </HeroInterno>

        {/* A dor antes do processo, no bloco navy da seção de elastômeros */}
        {service.dores && service.dores.length > 0 && (
          <section className="section-industrial bg-muted">
            <div className="container">
              <div className="max-w-3xl mb-10" data-reveal>
                <p className="section-eyebrow">Chegou aqui por causa disso?</p>
                <h2 className="section-title">Os sinais de que a peça precisa de serviço</h2>
              </div>
              <div className="sinais-grade" data-reveal>
                {service.dores.map((d, i) => (
                  <div key={i} className="sinais-card">
                    <span className="sinais-num">0{i + 1}</span>
                    <p className="leading-relaxed">{d}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-muted-foreground" data-reveal>
                Se reconheceu a peça em algum desses, na maioria das vezes ela volta a operar sem
                precisar comprar uma nova.{" "}
                <a href="#orcamento" className="text-primary underline underline-offset-2 font-medium">
                  Mande a medida e a foto
                </a>{" "}
                que avaliamos.
              </p>
            </div>
          </section>
        )}

        {/* Conteúdo: imagem + texto */}
        <section className="section-industrial bg-white">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <figure className="m-0" data-reveal>
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={service.image}
                    alt={`${service.title} na Graficon Revestimento de Cilindros`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted-foreground">
                  Laboratório próprio em São Paulo, com controle de processo em todas as etapas.
                </figcaption>
              </figure>

              <div data-reveal>
                <p className="section-eyebrow">Como resolvemos</p>
                <h2 className="section-title mb-5">O que a Graficon faz com a sua peça</h2>
                {service.longDescription.map((p, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed mb-4">{p}</p>
                ))}
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {service.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-semibold text-primary"
                    >
                      <Check className="h-3.5 w-3.5 text-cyan" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Como funciona: as mesmas etapas com rolagem da home */}
        <FeatureSteps
          etapas={ETAPAS}
          eyebrow="Como funciona"
          titulo={
            <>
              Da foto no WhatsApp <em>à peça recuperada</em>
            </>
          }
          subtitulo="O atendimento começa pela peça, não por uma tabela de preço."
          rodape={
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={registraWhatsApp("banda-atendimento")}
              className="btn-wa w-full justify-center whitespace-nowrap px-5 py-4 text-[15px] uppercase tracking-normal sm:w-auto sm:px-8 sm:text-base sm:tracking-wide"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Falar no WhatsApp agora
            </a>
          }
        />

        {/* Perguntas frequentes do serviço, com o efeito do FAQ da home */}
        <FaqAnimado
          titulo={`Dúvidas sobre ${service.title.toLowerCase()}`}
          itens={service.faq}
          promptIA={service.promptIA}
          origemIA={`servico-${service.slug}`}
        />

        {/* Orçamento na própria página */}
        <section id="orcamento" className="section-industrial bg-muted scroll-mt-28 md:scroll-mt-32">
          <div className="container max-w-3xl" data-reveal>
            <p className="section-eyebrow">Orçamento sem compromisso</p>
            <h2 className="section-title mb-4">Mande a medida e receba um orçamento técnico</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Preencha abaixo e a conversa abre no WhatsApp já com os dados da peça. Sem formulário
              longo e sem esperar retorno de e-mail.
            </p>
            <FormularioOrcamento
              pecaPadrao={service.pecaPadrao}
              placeholderMensagem={service.exemploMensagem}
              origem={`servico-${service.slug}`}
              className="contact-card"
            />
          </div>
        </section>

        {/* Outros serviços com os cards que mudam de cor da home */}
        <section className="section-industrial bg-white">
          <div className="container">
            <div className="max-w-3xl mb-10" data-reveal>
              <p className="section-eyebrow">Outros serviços</p>
              <h2 className="section-title">Conheça também</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3 md:gap-6">
              {others.map((s) => (
                <ColorChangeCard
                  key={s.slug}
                  to={`/servicos/${s.slug}`}
                  titulo={s.title}
                  descricao={s.description}
                  img={miniatura(s.image, 720)}
                  srcSet={`${miniatura(s.image, 720)} 720w, ${miniatura(s.image, 1200)} 1200w`}
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 33vw, calc(100vw - 4rem)"
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </div>
  );
};

export default ServicoDetalhe;
