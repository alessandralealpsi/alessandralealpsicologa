import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Clock, CalendarDays, Monitor } from "lucide-react";

import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Reveal } from "@/components/site/Reveal";
import { CRP, EMAIL, INSTAGRAM_URL, whatsappHref } from "@/lib/site-config";

import sobrePhoto from "@/assets/foto-principal.jpeg";
import shareImage from "@/assets/alessandra-compartilhamento.jpg.asset.json";

const SITE_URL = "https://alessandralealpsicologa.lovable.app";
const SHARE_IMAGE_URL = `${SITE_URL}${shareImage.url}`;
const TITLE = "Alessandra Leal | Psicóloga para mulheres no Tatuapé e online";
const DESCRIPTION =
  "Psicóloga para mulheres adultas no Tatuapé (SP) e online. Psicoterapia sobre sexualidade, desejo, autoestima, relacionamentos e saúde emocional.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#atendimento-psicologico`,
          name: "Alessandra Leal | Psicóloga",
          description: `Psicoterapia para mulheres adultas com Alessandra Leal, Psicóloga, ${CRP}. Atendimento online pelo Google Meet e presencial no Tatuapé, São Paulo/SP.`,
          url: `${SITE_URL}/`,
          image: SHARE_IMAGE_URL,
          email: EMAIL,
          sameAs: [INSTAGRAM_URL],
          address: {
            "@type": "PostalAddress",
            addressLocality: "São Paulo",
            addressRegion: "SP",
            addressCountry: "BR",
          },
          areaServed: {
            "@type": "Place",
            name: "Tatuapé, São Paulo/SP",
          },
          additionalProperty: {
            "@type": "PropertyValue",
            name: "Atendimento online",
            value: "Pelo Google Meet",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const TEMAS = [
  "Autoconhecimento corporal e emocional",
  "Sexualidade, prazer e desejo sexual",
  "Autoestima e autocuidado",
  "Relacionamentos",
  "Bloqueios e mitos sobre a sexualidade",
  "Saúde emocional nas diferentes fases da vida",
];

const CONCEITOS = [
  {
    t: "Escuta",
    d: "Um espaço para falar sobre suas experiências, sentimentos e questões sem julgamentos.",
  },
  {
    t: "Autoconhecimento",
    d: "Um processo de compreensão das emoções, do corpo, dos desejos e das próprias experiências.",
  },
  {
    t: "Cuidado",
    d: "Um acompanhamento construído respeitando o ritmo, a singularidade e as necessidades de cada mulher.",
  },
];

const FUNCIONAMENTO = [
  {
    icon: Clock,
    label: "Duração",
    value: "50 minutos",
    text: "Cada encontro tem a duração de 50 minutos.",
  },
  {
    icon: CalendarDays,
    label: "Frequência",
    value: "Semanal",
    text: "As sessões costumam ser semanais.",
  },
  {
    icon: Monitor,
    label: "Formato",
    value: "Online e presencial",
    text: "Atendimento online pelo Google Meet ou presencial no Tatuapé, São Paulo.",
  },
];

const ETAPAS = [
  {
    n: "01",
    label: "Contato inicial",
    sub: "Via WhatsApp",
    text: "Você clica no botão de agendamento e conversa diretamente comigo pelo WhatsApp. Nesse primeiro momento, podemos tirar suas dúvidas iniciais sobre a sessão e verificar os horários disponíveis na agenda.",
  },
  {
    n: "02",
    label: "Primeira sessão",
    sub: "Nosso primeiro encontro",
    text: "Agendamos o nosso primeiro encontro online ou presencial. Nessa sessão inicial, teremos um espaço de escuta para entender suas demandas, alinhar expectativas e estabelecer o contrato terapêutico.",
  },
  {
    n: "03",
    label: "Acompanhamento contínuo",
    sub: "Construindo o processo",
    text: "Após o alinhamento inicial, mantemos a frequência das sessões nos dias e horários combinados.",
  },
];

const PERGUNTAS = [
  {
    pergunta: "O atendimento é sigiloso?",
    resposta:
      "Sim. O sigilo é um dever profissional, com limites previstos no Código de Ética, que explico no início do acompanhamento.",
  },
  {
    pergunta: "Como funciona o online?",
    resposta: "Pelo Google Meet. Você precisa de um lugar reservado e conexão estável.",
  },
  {
    pergunta: "Preciso ter uma queixa sexual definida?",
    resposta: "Não. Podemos começar pelo que você está sentindo e quer compreender.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WhatsAppFloat />

      <main>
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-16 size-[28rem] rounded-full bg-primary/[0.07] md:size-[40rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-0 hidden size-[16rem] rounded-full bg-accent/[0.06] md:block"
          />

          <div className="relative z-10 mx-auto max-w-[72rem] px-6 md:px-10">
            <div className="grid items-start gap-10 md:gap-20 lg:grid-cols-[55fr_45fr] lg:gap-24">
              <div className="md:pt-6 lg:pt-4">
                <Reveal>
                  <span className="hairline-accent" />
                  <p className="eyebrow mt-7">Atendimento online e presencial no Tatuapé, São Paulo.</p>
                  <h1 className="mt-6 text-[2.1rem] leading-[1.12] sm:text-4xl lg:text-[2.95rem]">
                    Psicoterapia para mulheres: um espaço para compreender seu corpo, seu
                    desejo e sua sexualidade.
                  </h1>
                </Reveal>
              </div>

              <div className="lg:pt-28">
                <Reveal delay={140}>
                  <p className="max-w-xl text-[0.975rem] text-muted-foreground">
                    Psicóloga para mulheres adultas que buscam trilhar um caminho de
                    autoconhecimento e autocuidado, compreendendo e elaborando dificuldades
                    relacionadas à sexualidade, ao desejo sexual, à autoestima, aos relacionamentos
                    e à saúde emocional, nas diferentes fases da vida.
                  </p>
                  <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <a
                      href={whatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-xs font-medium tracking-[0.14em] uppercase text-primary-foreground transition-colors duration-300 hover:bg-primary-dark"
                    >
                      Agendar atendimento
                    </a>
                    <a
                      href="#sobre-mim"
                      className="inline-flex items-center justify-center rounded-full border border-primary/40 px-8 py-4 text-xs font-medium tracking-[0.14em] uppercase text-primary-dark transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      Conheça meu trabalho
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE MIM */}
        <section id="sobre-mim" className="py-20 md:py-28">
          <div className="mx-auto max-w-[84rem] px-6 md:px-10">
            <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <Reveal className="relative order-1">
                <div
                  aria-hidden="true"
                  className="absolute -left-6 -top-6 hidden h-[58%] w-[58%] rounded-tl-[12rem] border border-accent/40 sm:block"
                />
                <img
                  src={sobrePhoto}
                  alt="Alessandra Leal, psicóloga, em ambiente acolhedor"
                  className="relative aspect-[4/5] w-full rounded-t-[8rem] object-cover"
                />
              </Reveal>

              <div className="order-2">
                <Reveal>
                  <span className="hairline-accent" />
                  <p className="eyebrow mt-7">Sobre mim</p>
                  <h2 className="mt-3 max-w-xl text-[2.1rem] sm:text-4xl lg:text-[2.9rem]">
                    Muito prazer, sou Alessandra.
                  </h2>
                </Reveal>

                <Reveal
                  delay={120}
                  className="mt-8 max-w-xl space-y-5 text-[0.975rem] text-muted-foreground"
                >
                  <p>
                    Sou apaixonada por escutar histórias, pela reflexão contínua e pela forma como
                    as conexões humanas transformam a nossa vida. Acredito que a empatia, o respeito
                    e o diálogo sem julgamentos são as ferramentas mais potentes para construir
                    pontes e transformar realidades.
                  </p>
                  <p>
                    Sou psicóloga, graduada pela UNIP – Universidade Paulista. Curso a
                    pós-graduação em Psicoterapia da Sexualidade pela Viver Mais Psicologia, em
                    andamento. Trabalho a partir da orientação psicanalítica.
                  </p>
                  <p>
                    Escolhi trilhar esse caminho por acreditar que o bem-estar, a saúde mental e o
                    prazer caminham juntos. Meu objetivo é desmistificar tabus sobre relações, corpo
                    e sexualidade.
                  </p>
                </Reveal>

                <Reveal delay={200} className="mt-10 max-w-xl">
                  <div className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-accent/60"
                    />
                    <p className="font-display text-2xl leading-snug text-primary-dark sm:text-[1.7rem]">
                      Um espaço de escuta, acolhimento e reflexão.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PSICOTERAPIA */}
        <section id="psicoterapia" className="py-20 md:py-28">
          <div className="mx-auto max-w-[84rem] px-6 md:px-10">
            <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
              <Reveal>
                <p className="eyebrow">Psicoterapia</p>
                <h2 className="mt-6 max-w-md text-[2rem] sm:text-4xl">Psicoterapia individual</h2>
                <p className="mt-7 max-w-md text-[0.975rem] text-muted-foreground">
                  O acompanhamento psicológico voltado para a saúde sexual e o bem-estar feminino é
                  um processo contínuo, seguro e confidencial.
                </p>
              </Reveal>

              <Reveal delay={140}>
                <dl className="divide-y divide-border border-y border-border">
                  {CONCEITOS.map((c) => (
                    <div key={c.t} className="grid gap-2 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
                      <dt className="font-display text-2xl text-primary-dark">{c.t}</dt>
                      <dd className="text-[0.95rem] text-muted-foreground">{c.d}</dd>
                    </div>
                  ))}
                </dl>
                <p className="eyebrow mt-8">Cuidado também é autoconhecimento</p>
              </Reveal>
            </div>

            <Reveal className="mt-20 max-w-2xl">
              <span className="hairline-accent" aria-hidden="true" />
              <h2 className="mt-7 text-[2rem] sm:text-4xl">
                Alguns temas que podemos trabalhar
              </h2>
            </Reveal>

            <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {TEMAS.map((tema, i) => (
                <Reveal as="li" key={tema} delay={i * 90}>
                  <div className="h-full border-t border-border pt-6">
                    <h3 className="max-w-xs text-xl leading-snug sm:text-2xl">{tema}</h3>
                    <span className="hairline-accent mt-5" aria-hidden="true" />
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-12">
              <p className="max-w-xl text-[0.95rem] text-muted-foreground">
                Esses são alguns exemplos. Você também pode trazer outras questões.
              </p>
            </Reveal>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section id="como-funciona" className="bg-card py-20 md:py-28">
          <div className="mx-auto max-w-[84rem] px-6 md:px-10">
            <Reveal className="max-w-2xl">
              <span className="hairline-accent" />
              <h2 className="mt-7 text-[2rem] sm:text-4xl">Como funciona</h2>
            </Reveal>

            <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
              {FUNCIONAMENTO.map((item, i) => (
                <Reveal key={item.label} delay={i * 90} className="border-t border-border pt-7">
                  <item.icon className="size-5 text-accent" strokeWidth={1.25} aria-hidden="true" />
                  <p className="eyebrow mt-5">{item.label}</p>
                  <h3 className="mt-2 text-2xl">{item.value}</h3>
                  <p className="mt-4 text-[0.925rem] text-muted-foreground">{item.text}</p>
                </Reveal>
              ))}
            </div>

            <ol className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
              <span
                aria-hidden="true"
                className="absolute left-[0.3rem] top-2 h-full w-px bg-border md:left-0 md:top-[0.3rem] md:h-px md:w-full"
              />
              {ETAPAS.map((e, i) => (
                <Reveal as="li" key={e.n} delay={i * 110} className="relative pl-8 md:pl-0 md:pt-10">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 size-[0.6rem] rounded-full bg-accent md:top-0"
                  />
                  <span className="numeral">{e.n}</span>
                  <p className="eyebrow mt-2">{e.label}</p>
                  <h3 className="mt-3 text-2xl">{e.sub}</h3>
                  <p className="mt-4 max-w-sm text-[0.925rem] text-muted-foreground">{e.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* PERGUNTAS FREQUENTES */}
        <section id="perguntas-frequentes" className="py-20 md:py-28" aria-labelledby="faq-titulo">
          <div className="mx-auto grid max-w-[84rem] gap-12 px-6 md:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <Reveal>
              <span className="hairline-accent" />
              <p className="eyebrow mt-7">Dúvidas iniciais</p>
              <h2 id="faq-titulo" className="mt-4 text-[2rem] sm:text-4xl">
                Perguntas frequentes
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="border-y border-border">
                {PERGUNTAS.map((item) => (
                  <details key={item.pergunta} className="group border-b border-border last:border-b-0">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl leading-snug text-foreground transition-colors hover:text-primary-dark sm:text-2xl [&::-webkit-details-marker]:hidden">
                      <span>{item.pergunta}</span>
                      <ChevronDown
                        className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="max-w-2xl pb-7 pr-8 text-[0.95rem] text-muted-foreground">
                      {item.resposta}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* CHAMADA FINAL / CONTATO */}
        <section id="contato" className="bg-primary py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
            <Reveal>
              <span className="mx-auto block h-px w-10 bg-primary-foreground/50" aria-hidden="true" />
              <h2 className="mt-8 text-[2.1rem] text-primary-foreground sm:text-[2.7rem]">
                Talvez seja hora de olhar para você com mais cuidado.
              </h2>
              <p className="mx-auto mt-7 max-w-xl text-[0.975rem] text-primary-foreground/85">
                Se quiser conversar para tirar dúvidas e verificar horários, envie uma mensagem.
              </p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-11 inline-flex items-center justify-center rounded-full bg-card px-9 py-4 text-xs font-medium tracking-[0.14em] uppercase text-primary-dark transition-colors duration-300 hover:text-accent"
              >
                Enviar mensagem
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
