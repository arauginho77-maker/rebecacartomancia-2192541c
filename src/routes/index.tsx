import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Heart,
  Home,
  Menu,
  MessageCircle,
  MoonStar,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import {
  ANNUAL_READING,
  CONSULTATIONS,
  DISPLAY_PHONE,
  GENERAL_WHATSAPP_URL,
  PHONE_WHATSAPP_URL,
  PROMOTION_ENABLED,
  QUESTION_PACKS,
  formatPrice,
  getOfferPrice,
  offerWhatsappUrl,
  type Offering,
} from "@/lib/offerings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rebeca Cartomante | Tarô e Baralho Cigano" },
      {
        name: "description",
        content:
          "Descubra as respostas que você tanto procura com consultas de Tarô e Baralho Cigano. Promoção de Natal, Tiragem Anual 2027 e atendimento por ligação.",
      },
      { property: "og:title", content: "Rebeca Cartomante | Descubra suas respostas" },
      {
        property: "og:description",
        content:
          "Consultas de Tarô e Baralho Cigano com atendimento sigiloso. Escolha sua leitura e chame Rebeca no WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Consultas", href: "#consultas" },
  { label: "Tiragem 2027", href: "#tiragem-2027" },
  { label: "Por ligação", href: "#ligacao" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
];

const consultationIcons = [Heart, BriefcaseBusiness, Clock3, MoonStar, Sparkles];

const annualTopics = [
  "Amor e relacionamentos",
  "Prosperidade e finanças",
  "Trabalho e carreira",
  "Vida pessoal",
  "Espiritualidade",
  "Previsão mês a mês",
  "Conselho final",
];

const steps = [
  { number: "01", title: "Escolha a consulta", text: "Encontre a leitura que mais combina com o seu momento." },
  { number: "02", title: "Chame no WhatsApp", text: "O botão já abre uma mensagem com a consulta e o valor escolhidos." },
  { number: "03", title: "Combine os detalhes", text: "Converse com Rebeca para combinar o pagamento e o horário." },
  { number: "04", title: "Receba sua leitura", text: "Tenha um atendimento personalizado, acolhedor e sigiloso." },
];

const faqs = [
  {
    question: "Como funciona a consulta?",
    answer:
      "Você escolhe a leitura, chama Rebeca pelo WhatsApp e combina o pagamento e o horário. A consulta é conduzida de forma personalizada, com espaço para suas perguntas e orientações das cartas.",
  },
  {
    question: "Posso fazer a consulta por ligação?",
    answer:
      "Sim. A consulta por ligação permite que você receba sua leitura no conforto da sua casa, com praticidade, segurança e a mesma conexão espiritual.",
  },
  {
    question: "Como escolher a consulta ideal?",
    answer:
      "Se você tem dúvidas pontuais, as perguntas avulsas podem ser uma boa escolha. Para uma visão mais ampla, considere as leituras com mais tempo. Se ainda estiver em dúvida, chame Rebeca no WhatsApp para conversar.",
  },
  {
    question: "O atendimento é sigiloso?",
    answer:
      "Sim. Suas perguntas e tudo o que for compartilhado durante o atendimento são tratados com sigilo e respeito.",
  },
];

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.5-4.75A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M8.1 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.8c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.8-.8c.2-.2.4-.2.6-.1l1.8.8c.3.1.4.3.4.5 0 .6-.3 1.2-.8 1.5-.5.4-1.2.5-1.8.3-1.5-.4-3-1.2-4.2-2.3-1.1-1.1-1.9-2.4-2.3-3.6-.3-.8-.1-1.7.2-2.4Z" />
    </svg>
  );
}

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 32" className={className} fill="none" aria-hidden="true">
      <path d="M20 5a12 12 0 1 0 0 22A10 10 0 0 1 20 5Z" fill="var(--crimson)" />
      <circle cx="32" cy="16" r="10" fill="var(--crimson)" stroke="var(--gold)" strokeWidth="1" />
      <path d="M44 5a12 12 0 1 1 0 22A10 10 0 0 0 44 5Z" fill="var(--crimson)" />
      <path d="m32 1 1.5 3.5L37 6l-3.5 1.5L32 11l-1.5-3.5L27 6l3.5-1.5L32 1Z" fill="var(--gold)" />
    </svg>
  );
}

function Sparkle({ x, y, size = 12 }: { x: number; y: number; size?: number }) {
  return (
    <path
      d={`M ${x} ${y - size} L ${x + size * 0.18} ${y - size * 0.18} L ${x + size} ${y} L ${x + size * 0.18} ${y + size * 0.18} L ${x} ${y + size} L ${x - size * 0.18} ${y + size * 0.18} L ${x - size} ${y} L ${x - size * 0.18} ${y - size * 0.18} Z`}
      fill="var(--gold)"
    />
  );
}

function MysticArtwork() {
  return (
    <div className="relative mx-auto w-full max-w-[31rem]">
      <div className="absolute -inset-3 rounded-[2rem] border border-gold/20" />
      <div className="absolute -inset-6 rounded-[2.5rem] border border-gold/10" />
      <svg
        viewBox="0 0 520 600"
        role="img"
        aria-label="Gato preto com laço vermelho, lua vermelha, cartas, rosas e vela"
        className="relative w-full rounded-[1.75rem] shadow-red"
      >
        <defs>
          <radialGradient id="art-background" cx="50%" cy="25%" r="80%">
            <stop offset="0%" stopColor="var(--wine)" />
            <stop offset="65%" stopColor="var(--card)" />
            <stop offset="100%" stopColor="var(--night)" />
          </radialGradient>
          <linearGradient id="card-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--gold-light)" />
            <stop offset="100%" stopColor="var(--gold)" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="516" height="596" rx="28" fill="url(#art-background)" stroke="var(--gold)" strokeWidth="2" />
        <rect x="15" y="15" width="490" height="570" rx="20" fill="none" stroke="var(--gold)" strokeOpacity=".35" />

        <circle cx="260" cy="172" r="102" fill="var(--crimson)" opacity=".9" />
        <circle cx="260" cy="172" r="91" fill="none" stroke="var(--gold-light)" strokeOpacity=".35" />
        <circle cx="260" cy="172" r="72" fill="none" stroke="var(--gold-light)" strokeOpacity=".18" />
        <path d="M281 79a98 98 0 0 0 0 186 108 108 0 0 1 0-186Z" fill="var(--gold-light)" opacity=".14" />
        <circle cx="224" cy="137" r="7" fill="var(--wine)" opacity=".45" />
        <circle cx="294" cy="202" r="11" fill="var(--wine)" opacity=".35" />
        <circle cx="273" cy="111" r="4" fill="var(--wine)" opacity=".4" />

        <path d="M57 74a27 27 0 1 0 0 52 30 30 0 0 1 0-52Z" fill="var(--crimson)" />
        <circle cx="111" cy="100" r="25" fill="var(--crimson)" stroke="var(--gold)" strokeOpacity=".6" />
        <path d="M463 74a27 27 0 1 1 0 52 30 30 0 0 0 0-52Z" fill="var(--crimson)" />
        <Sparkle x={62} y={182} size={15} />
        <Sparkle x={438} y={185} size={12} />
        <Sparkle x={390} y={82} size={9} />
        <Sparkle x={145} y={205} size={8} />
        <circle cx="95" cy="225" r="2" fill="var(--gold-light)" />
        <circle cx="423" cy="237" r="2" fill="var(--gold-light)" />

        <g transform="rotate(-14 140 413)">
          <rect x="75" y="296" width="132" height="224" rx="8" fill="var(--night)" stroke="url(#card-gold)" strokeWidth="3" />
          <rect x="86" y="308" width="110" height="200" rx="4" fill="none" stroke="var(--gold)" strokeOpacity=".65" />
          <circle cx="141" cy="383" r="38" fill="none" stroke="var(--gold)" strokeWidth="2" />
          <circle cx="141" cy="383" r="22" fill="var(--gold)" opacity=".85" />
          {Array.from({ length: 12 }).map((_, index) => (
            <path key={index} d="M141 334v15" stroke="var(--gold)" strokeWidth="3" transform={`rotate(${index * 30} 141 383)`} />
          ))}
          <path d="M116 455q25-25 50 0" fill="none" stroke="var(--gold)" />
          <Sparkle x={141} y={472} size={8} />
        </g>

        <g transform="rotate(14 381 424)">
          <rect x="319" y="310" width="126" height="210" rx="8" fill="var(--night)" stroke="url(#card-gold)" strokeWidth="3" />
          <rect x="330" y="322" width="104" height="186" rx="4" fill="none" stroke="var(--gold)" strokeOpacity=".65" />
          <path d="M394 353a45 45 0 1 0 0 85 50 50 0 0 1 0-85Z" fill="var(--gold)" opacity=".85" />
          <Sparkle x={356} y={370} size={8} />
          <Sparkle x={409} y={457} size={9} />
        </g>

        <path d="M188 490c-13-70 1-138 27-169 17-20 74-20 91 0 27 32 40 99 26 169Z" fill="var(--night)" stroke="var(--gold)" strokeOpacity=".55" strokeWidth="2" />
        <path d="m196 294 8-85 58 58M324 294l-8-85-58 58" fill="var(--night)" stroke="var(--gold)" strokeOpacity=".7" strokeWidth="2" strokeLinejoin="round" />
        <path d="m207 232 8 44 28 8M313 232l-8 44-28 8" fill="var(--wine-light)" opacity=".8" />
        <ellipse cx="260" cy="294" rx="72" ry="65" fill="var(--night)" stroke="var(--gold)" strokeOpacity=".55" strokeWidth="2" />
        <path d="M213 291q20-17 38 0-20 16-38 0ZM269 291q20-17 38 0-20 16-38 0Z" fill="var(--gold-light)" />
        <ellipse cx="234" cy="291" rx="3" ry="10" fill="var(--night)" />
        <ellipse cx="286" cy="291" rx="3" ry="10" fill="var(--night)" />
        <path d="m253 316 7 5 7-5M260 321v9m0 0q-12 10-22 0m22 0q12 10 22 0" fill="none" stroke="var(--gold-light)" strokeWidth="2" strokeLinecap="round" />
        <path d="M205 316h-55m55 12-51 9m161-21h55m-55 12 51 9" stroke="var(--gold-light)" strokeOpacity=".65" strokeWidth="1.5" />
        <path d="m260 347-36-20-10 43 46-9 46 9-10-43Z" fill="var(--crimson)" stroke="var(--gold-light)" strokeOpacity=".5" />
        <circle cx="260" cy="354" r="13" fill="var(--wine-light)" stroke="var(--gold)" />
        <path d="m260 366-9 37 9-6 9 6Z" fill="var(--crimson)" />

        <g>
          <rect x="412" y="309" width="45" height="126" rx="5" fill="var(--crimson)" stroke="var(--gold)" strokeOpacity=".6" />
          <path d="M434 309v-18" stroke="var(--gold-light)" strokeWidth="3" />
          <path className="candle-flame" d="M434 289c-19-18 2-40 2-40s17 24-2 40Z" fill="var(--gold-light)" />
          <path d="M406 435h58l-7 12h-44Z" fill="var(--gold)" opacity=".75" />
          <path d="M418 335q9 8 16 0t16 0" fill="none" stroke="var(--gold-light)" strokeOpacity=".35" />
        </g>

        <g stroke="var(--gold-light)" strokeOpacity=".55" strokeWidth="1.5">
          <path d="m135 535 18-54 22 54-20 27Z" fill="var(--royal)" />
          <path d="m153 481 2 81m-20-27h40" fill="none" />
          <path d="m337 548 14-44 19 44-17 23Z" fill="var(--royal)" />
          <path d="m351 504 2 67m-16-23h33" fill="none" />
        </g>

        <g fill="var(--crimson)" stroke="var(--wine-light)" strokeWidth="3">
          <path d="M54 510c-32-35 23-63 43-30 29-29 68 16 32 42 20 37-34 55-51 23-31 26-68-11-24-35Z" />
          <path d="M390 526c-24-31 19-53 37-26 25-23 55 15 25 36 17 29-27 43-42 18-24 20-52-10-20-28Z" />
        </g>
        <path d="M66 521c17-29 47-14 38 7-7 17-33 12-29-3 4-10 19-7 16 1M403 533c13-20 34-9 27 6-6 12-25 7-20-3 3-7 13-4 10 1" fill="none" stroke="var(--gold-light)" strokeOpacity=".45" strokeWidth="2" />
        <path d="M75 556q30 5 55 27M434 555q-25 8-44 29" stroke="var(--wine-light)" strokeWidth="6" strokeLinecap="round" />
        <Sparkle x={260} y={552} size={13} />
      </svg>
      <div className="float-soft absolute -right-3 -top-5 rounded-full border border-gold/30 bg-card px-4 py-2 text-xs uppercase tracking-[0.18em] text-gold shadow-gold sm:-right-6">
        Tarô · Baralho Cigano
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <p className="mb-3 flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
        <Star className="h-3 w-3 fill-gold" aria-hidden="true" /> {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-medium leading-none text-foreground sm:text-5xl">{title}</h2>
      <div className="ornament-line mx-auto mt-5 h-px w-28" />
      {children ? <div className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">{children}</div> : null}
    </div>
  );
}

function OfferPrice({ offering, compact = false }: { offering: Offering; compact?: boolean }) {
  const currentPrice = getOfferPrice(offering);

  return (
    <div className={compact ? "text-right" : "mt-6"}>
      {PROMOTION_ENABLED ? (
        <p className="text-xs text-muted-foreground">
          de <s>{formatPrice(offering.regularPrice)}</s> por
        </p>
      ) : null}
      <p className={`${compact ? "text-2xl" : "text-4xl"} font-display font-semibold leading-tight text-gold-light`}>
        {formatPrice(currentPrice)}
      </p>
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="stars pointer-events-none fixed inset-0 -z-0" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-night/95 backdrop-blur-md">
        <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Rebeca Cartomante — Início">
            <BrandMark className="h-7 w-14 shrink-0" />
            <span className="leading-none">
              <span className="block font-script text-3xl text-gold-light">Rebeca</span>
              <span className="mt-1 block text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">Cartomante</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-xs font-medium text-muted-foreground transition-colors hover:text-gold-light">
                {item.label}
              </a>
            ))}
          </nav>

          <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold lg:inline-flex">
            <WhatsAppIcon className="h-4 w-4" /> Chamar no WhatsApp
          </a>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen ? (
          <nav className="border-t border-gold/15 bg-night px-5 py-5 lg:hidden" aria-label="Navegação para celular">
            <div className="mx-auto grid max-w-7xl gap-1">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm text-foreground transition-colors hover:bg-secondary hover:text-gold-light">
                  {item.label}
                </a>
              ))}
              <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold mt-3 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold">
                <WhatsAppIcon className="h-4 w-4" /> Chamar no WhatsApp
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="conteudo" className="relative z-10 pt-[4.75rem]">
        <section id="inicio" className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-14 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-8 lg:py-24">
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-gold/25 bg-secondary/40 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5" /> Tarô e Baralho Cigano
            </div>
            <h1 className="font-display text-[2.8rem] font-medium leading-[0.98] text-foreground sm:text-6xl lg:text-[4.4rem]">
              Descubra as <span className="font-script font-normal text-gradient-gold">respostas</span> que você tanto procura
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground lg:mx-0 lg:text-lg">
              Uma leitura para iluminar seus caminhos, acolher suas dúvidas e ajudar você a enxergar novas possibilidades.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-sm font-bold">
                <WhatsAppIcon className="h-5 w-5" /> Chamar no WhatsApp
              </a>
              <a href="#consultas" className="btn-outline-gold inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold">
                Ver consultas <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground lg:justify-start">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> Atendimento sigiloso</span>
              <span className="inline-flex items-center gap-2"><PhoneCall className="h-4 w-4 text-gold" /> Consulta por ligação</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-gold" /> Leitura personalizada</span>
            </div>
          </div>
          <MysticArtwork />
        </section>

        {PROMOTION_ENABLED ? (
          <section aria-label="Promoção de Natal" className="relative border-y border-gold/30 bg-wine py-6 shadow-red">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-5 text-center sm:flex-row sm:gap-6">
              <div>
                <p className="font-script text-3xl leading-none text-gold-light">Promoção de Natal</p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.25em] text-foreground/80">Condições especiais nas consultas</p>
              </div>
              <div className="hidden h-12 w-px bg-gold/40 sm:block" />
              <p className="font-display text-4xl font-bold text-gold-light sm:text-5xl">50% <span className="text-2xl">OFF</span></p>
              <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-wider">
                <WhatsAppIcon className="h-4 w-4" /> Aproveitar agora
              </a>
            </div>
          </section>
        ) : null}

        <section id="consultas" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8 lg:py-24">
          <SectionHeading eyebrow="Consultas" title="Qual caminho você quer iluminar?">
            <p>Escolha sua leitura e venha com as suas perguntas. Cada atendimento é conduzido de forma única para o seu momento.</p>
          </SectionHeading>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CONSULTATIONS.map((offering, index) => {
              const Icon = consultationIcons[index] ?? Sparkles;
              const featured = offering.name === "Leitura Completa";
              return (
                <article key={offering.name} className={`card-mystic relative flex flex-col rounded-2xl p-6 sm:p-7 ${featured ? "border-gold/60" : ""}`}>
                  {PROMOTION_ENABLED ? (
                    <span className="absolute right-5 top-5 rounded-full bg-crimson px-3 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-foreground">50% OFF</span>
                  ) : null}
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-secondary/60 text-gold-light">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="max-w-[13rem] font-display text-3xl font-semibold leading-none">{offering.name}</h3>
                  {offering.duration ? <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">Duração · {offering.duration}</p> : <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">Tarô · Baralho Cigano</p>}
                  <div className="flex-1">
                    <OfferPrice offering={offering} />
                  </div>
                  <a href={offerWhatsappUrl(offering)} target="_blank" rel="noreferrer" className="btn-gold mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-center text-xs font-bold uppercase tracking-wider">
                    Quero esta consulta <ArrowRight className="h-4 w-4" />
                  </a>
                </article>
              );
            })}

            <article className="flex flex-col justify-center rounded-2xl border border-dashed border-gold/35 bg-secondary/25 p-7 text-center sm:max-lg:col-span-2 lg:col-span-1">
              <MessageCircle className="mx-auto h-7 w-7 text-gold" />
              <h3 className="mt-4 font-display text-3xl">Não sabe qual escolher?</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">Conte seu momento para Rebeca e tire suas dúvidas antes de decidir.</p>
              <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-outline-gold mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-5 text-xs font-bold uppercase tracking-wider">
                Quero ajuda para escolher
              </a>
            </article>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-secondary/70 to-card">
            <div className="border-b border-gold/20 px-6 py-7 text-center sm:px-10">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">Para dúvidas pontuais</p>
              <h3 className="mt-2 font-display text-4xl">Perguntas avulsas</h3>
            </div>
            <div className="grid sm:grid-cols-2">
              {QUESTION_PACKS.map((offering) => (
                <div key={offering.name} className="flex items-center justify-between gap-4 border-b border-gold/15 p-5 last:border-b-0 sm:p-6 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0">
                  <div>
                    <h4 className="font-display text-2xl font-semibold capitalize">{offering.name}</h4>
                    <a href={offerWhatsappUrl(offering)} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light underline-offset-4 hover:underline">
                      Escolher <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <OfferPrice offering={offering} compact />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tiragem-2027" className="relative scroll-mt-24 overflow-hidden border-y border-gold/25 bg-royal/50">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-gold/15" aria-hidden="true" />
          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-gold/15" aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <p className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold-light"><Sparkles className="h-4 w-4" /> Uma leitura completa para o seu novo ciclo</p>
              <h2 className="mt-5 font-display text-5xl font-medium leading-[0.9] sm:text-6xl">Tiragem Anual <span className="block text-gradient-gold">2027</span></h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">Um panorama para você se preparar para os próximos doze meses com mais clareza e direcionamento.</p>
              <div className="mt-8 grid gap-x-7 gap-y-4 sm:grid-cols-2">
                {annualTopics.map((topic) => (
                  <div key={topic} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold-light"><Check className="h-3.5 w-3.5" /></span>
                    {topic}
                  </div>
                ))}
              </div>
            </div>

            <div className="card-mystic relative rounded-3xl p-7 text-center shadow-gold sm:p-10">
              <CalendarDays className="mx-auto h-10 w-10 text-gold-light" strokeWidth={1.3} />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Seu 2027 começa aqui</p>
              <p className="mt-4 font-display text-6xl font-semibold text-gold-light">{formatPrice(ANNUAL_READING.regularPrice)}</p>
              <p className="mt-2 text-sm text-muted-foreground">Leitura personalizada · Atendimento sigiloso</p>
              <div className="my-7 ornament-line h-px w-full" />
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light"><Clock3 className="h-4 w-4" /> Vagas limitadas</p>
              <a href={offerWhatsappUrl(ANNUAL_READING)} target="_blank" rel="noreferrer" className="btn-gold mt-7 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold">
                Garantir minha leitura <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="ligacao" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="relative mx-auto w-full max-w-sm py-8">
            <div className="absolute inset-0 rounded-full bg-crimson/15 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto w-[15rem] rounded-[2.6rem] border border-gold/45 bg-night p-3 shadow-red sm:w-[17rem]">
              <div className="relative flex h-[28rem] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-gold/15 bg-gradient-to-b from-wine to-card px-6 text-center">
                <div className="absolute left-1/2 top-3 h-5 w-20 -translate-x-1/2 rounded-full bg-night" />
                <BrandMark className="h-16 w-32" />
                <p className="mt-8 font-script text-4xl text-gold-light">Rebeca Cartomante</p>
                <div className="my-8 flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-crimson shadow-red">
                  <PhoneCall className="h-10 w-10 text-foreground" />
                </div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Consulta por ligação</p>
                <div className="mt-8 flex items-center gap-5 text-gold-light">
                  <span className="h-2 w-2 rounded-full bg-gold" /><span className="h-2 w-2 rounded-full bg-gold" /><span className="h-2 w-2 rounded-full bg-gold" />
                </div>
              </div>
            </div>
            <Sparkles className="absolute right-2 top-4 h-10 w-10 text-gold" strokeWidth={1} />
          </div>

          <div className="text-center lg:text-left">
            <p className="font-script text-4xl text-gold-light">Novidade</p>
            <h2 className="mt-2 font-display text-5xl font-medium leading-none sm:text-6xl">Sua consulta agora também por <span className="text-gradient-gold">ligação</span></h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">Você escolhe como quer viver esse momento. A ligação torna o atendimento ainda mais simples, sem perder a conexão com as cartas.</p>
            <div className="mt-8 space-y-5 text-left">
              {[
                { icon: ShieldCheck, title: "Atendimento prático e seguro" },
                { icon: Home, title: "No conforto da sua casa" },
                { icon: MoonStar, title: "A mesma conexão espiritual" },
              ].map(({ icon: Icon, title }) => (
                <div key={title} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-secondary/60 text-gold-light"><Icon className="h-5 w-5" /></span>
                  <p className="font-display text-2xl">{title}</p>
                </div>
              ))}
            </div>
            <a href={PHONE_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-sm font-bold">
              <WhatsAppIcon className="h-5 w-5" /> Quero consultar por ligação
            </a>
          </div>
        </section>

        <section id="como-funciona" className="scroll-mt-24 border-y border-gold/15 bg-secondary/20">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
            <SectionHeading eyebrow="Passo a passo" title="Como funciona" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="relative text-center sm:px-3">
                  <p className="font-script text-6xl text-gold/50">{step.number}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-sm font-bold">
                <WhatsAppIcon className="h-5 w-5" /> Chamar no WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section id="duvidas" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-20 lg:py-24">
          <SectionHeading eyebrow="Antes de escolher" title="Dúvidas frequentes" />
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="card-mystic group rounded-xl px-5 py-5 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-2xl font-semibold marker:hidden">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-gold transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">Ficou com outra dúvida?</p>
            <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-outline-gold mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-wider">
              <WhatsAppIcon className="h-4 w-4" /> Falar com Rebeca no WhatsApp
            </a>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-gold/20 bg-wine/50">
          <div className="stars absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-5 py-20 text-center sm:py-24">
            <BrandMark className="mx-auto h-12 w-24" />
            <p className="mt-7 font-script text-4xl text-gold-light">As cartas estão prontas</p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">Permita-se enxergar novas possibilidades para o seu caminho.</h2>
            <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-8 text-sm font-bold">
              <WhatsAppIcon className="h-5 w-5" /> Chamar Rebeca no WhatsApp
            </a>
            <p className="mt-4 text-xs text-muted-foreground">
              <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="underline-offset-4 transition-colors hover:text-gold-light hover:underline">{DISPLAY_PHONE}</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-gold/15 bg-night px-5 py-9 text-center">
        <a href="#inicio" className="font-script text-4xl text-gold-light">Rebeca Cartomante</a>
        <p className="mt-2 text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground">Tarô · Baralho Cigano</p>
        <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-gold mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-wider">
          <WhatsAppIcon className="h-4 w-4" /> Chamar no WhatsApp
        </a>
        <p className="mt-4 text-xs text-muted-foreground">
          <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" className="underline-offset-4 transition-colors hover:text-gold-light hover:underline">{DISPLAY_PHONE}</a>
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-xs leading-6 text-muted-foreground">As leituras têm caráter interpretativo e não substituem orientação médica, psicológica, jurídica ou financeira.</p>
        <p className="mt-5 text-xs text-muted-foreground">© {new Date().getFullYear()} Rebeca Cartomante</p>
      </footer>

      <a href={GENERAL_WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={`Falar com Rebeca no WhatsApp pelo telefone ${DISPLAY_PHONE}`} className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-gold-light/30 bg-whatsapp text-primary-foreground shadow-gold transition-transform hover:scale-105 sm:h-16 sm:w-16">
        <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </div>
  );
}
