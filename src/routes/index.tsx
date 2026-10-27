import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-tarot.jpg";

const WHATS = "https://wa.me/5565999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20de%20Tarot.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tarot & Cartomancia — Leituras intuitivas online e presencial" },
      { name: "description", content: "Encontre clareza para amor, carreira e finanças com leituras de Tarot personalizadas, com sigilo e acolhimento." },
      { property: "og:title", content: "Tarot & Cartomancia — Clareza para seus caminhos" },
      { property: "og:description", content: "Leituras intuitivas e personalizadas por áudio, vídeo ou presencial. Agende via WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
    </svg>
  );
}

function Moon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z" />
    </svg>
  );
}

function WhatsIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
    </svg>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-gold">
        <Star className="h-3 w-3" /> {eyebrow} <Star className="h-3 w-3" />
      </p>
      <h2 className="font-display text-3xl text-foreground md:text-4xl">{title}</h2>
      <div className="mx-auto mt-5 h-px w-24 bg-gradient-gold" />
    </div>
  );
}

const services = [
  { title: "Consulta Completa", tag: "Mais procurada", desc: "Uma leitura profunda sobre amor, carreira e finanças para enxergar o momento presente e as tendências dos próximos meses.", time: "60 minutos", modes: ["Vídeo", "Presencial"] },
  { title: "Tiragem Focada", tag: "Dúvida pontual", desc: "Ideal para uma área específica ou uma decisão importante. Respostas objetivas e direcionamento prático.", time: "30 minutos", modes: ["Áudio", "Vídeo"] },
  { title: "Análise do Ano / Mesa Real", tag: "Visão ampla", desc: "A Mesa Real com as 36 cartas do Baralho Cigano revela um panorama completo da sua vida: casa, relacionamentos, trabalho, saúde e espiritualidade, com previsões mês a mês.", time: "90 minutos", modes: ["Vídeo", "Presencial", "Áudio"] },
];

const steps = [
  { n: "I", t: "Escolha sua consulta", d: "Selecione a tiragem ideal e entre em contato pelo WhatsApp." },
  { n: "II", t: "Defina seu tema", d: "Conte sua dúvida ou área de interesse e confirme o agendamento." },
  { n: "III", t: "Receba sua leitura", d: "Com total sigilo, respeito e direcionamento prático para seus caminhos." },
];

const testimonials = [
  { name: "Juliana M.", city: "São Paulo", text: "Saí da consulta com uma clareza que eu não tinha há meses. Leitura acolhedora e muito certeira!" },
  { name: "Carla R.", city: "Cuiabá", text: "Fiz a Mesa Real e fiquei impressionada com os detalhes. Me ajudou a tomar uma decisão de carreira." },
  { name: "Fernanda S.", city: "Rio de Janeiro", text: "Atendimento ético e cheio de carinho. Me senti ouvida, sem julgamentos. Recomendo de olhos fechados." },
  { name: "Patrícia L.", city: "Curitiba", text: "A tiragem focada foi direto ao ponto. Respostas claras e conselhos práticos que já estou aplicando." },
];

const faqs = [
  { q: "Preciso estar ao vivo na hora da leitura?", a: "Não necessariamente. Você pode escolher a consulta ao vivo por chamada de vídeo ou receber sua leitura gravada em áudio." },
  { q: "O tarot adivinha o futuro com 100% de certeza?", a: "Não. O tarot mostra tendências e energias do momento. Seu livre-arbítrio sempre pode transformar os caminhos — o tarot é uma ferramenta de orientação e autoconhecimento." },
  { q: "Como é feito o pagamento?", a: "Aceito PIX e cartão de crédito. O pagamento é feito antecipadamente para confirmar o agendamento." },
  { q: "Qual o prazo de envio para leituras gravadas?", a: "As leituras em áudio são enviadas em até 48 horas úteis após a confirmação do pagamento." },
];

function Index() {
  return (
    <div className="relative overflow-hidden">
      <div className="stars pointer-events-none fixed inset-0 -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-night/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-2 font-display text-lg tracking-widest text-gold">
            <Moon className="h-5 w-5" /> ARCANA
          </a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#sobre" className="hover:text-gold">Sobre</a>
            <a href="#servicos" className="hover:text-gold">Consultas</a>
            <a href="#como" className="hover:text-gold">Como funciona</a>
            <a href="#faq" className="hover:text-gold">Dúvidas</a>
          </nav>
          <a href={WHATS} target="_blank" rel="noreferrer" className="btn-gold rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider">
            Agendar
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="text-center md:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold">
            <Star className="h-3 w-3" /> Tarot & Cartomancia
          </p>
          <h1 className="font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
            Encontre <span className="text-gradient-gold">Clareza</span> e Direcionamento para Seus Caminhos
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Leituras intuitivas e personalizadas para amor, carreira, finanças e decisões importantes.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <a href={WHATS} target="_blank" rel="noreferrer" className="btn-gold inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold">
              <WhatsIcon className="h-5 w-5" /> Agendar Consulta via WhatsApp
            </a>
            <a href="#servicos" className="text-sm text-gold underline-offset-4 hover:underline">Ver consultas →</a>
          </div>
          <div className="mt-10 flex justify-center gap-8 text-sm text-muted-foreground md:justify-start">
            <div><p className="font-display text-2xl text-gold">8+</p>anos de prática</div>
            <div><p className="font-display text-2xl text-gold">2.000+</p>leituras</div>
            <div><p className="font-display text-2xl text-gold">100%</p>sigilo</div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] border border-border" />
          <div className="absolute -inset-8 rounded-[2.5rem] border border-border opacity-50" />
          <img src={hero} alt="Tiragem de cartas de tarot sobre veludo roxo com velas e cristais" width={1024} height={1280} className="relative rounded-[1.5rem] shadow-gold" />
          <Moon className="absolute -right-6 -top-6 h-12 w-12 text-gold" />
          <Star className="absolute -bottom-4 -left-4 h-8 w-8 text-gold" />
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="mx-auto max-w-4xl px-5 py-20">
        <SectionTitle eyebrow="Sobre mim" title="Uma leitura feita com alma" />
        <div className="card-mystic rounded-2xl p-8 text-center md:p-12">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Há mais de 8 anos me dedico ao Tarot e à Cartomancia, acolhendo pessoas que buscam respostas,
            conforto e novos caminhos. Cada consulta é conduzida com sensibilidade, ética e respeito absoluto à
            sua história — sem julgamentos, sem medo, com verdade e carinho.
          </p>
          <blockquote className="mt-10 font-serif text-2xl italic text-gradient-gold md:text-3xl">
            “O tarot não dita o seu destino — ele ilumina o caminho para que você escolha com consciência.”
          </blockquote>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Consultas" title="Escolha sua tiragem" />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="card-mystic flex flex-col rounded-2xl p-8">
              <span className="mb-4 self-start rounded-full bg-secondary px-3 py-1 text-xs text-gold">{s.tag}</span>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <p className="mt-6 text-sm text-gold">⏳ {s.time}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.modes.map((m) => (
                  <span key={m} className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">{m}</span>
                ))}
              </div>
              <a href={WHATS} target="_blank" rel="noreferrer" className="btn-gold mt-8 rounded-full py-3 text-center text-sm font-semibold">
                Quero esta consulta
              </a>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Atendimento por <span className="text-gold">Áudio</span>, <span className="text-gold">Chamada de Vídeo</span> ou <span className="text-gold">Presencial</span>.
        </p>
      </section>

      {/* Como funciona */}
      <section id="como" className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Passo a passo" title="Como funciona o atendimento" />
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold font-display text-xl text-gold shadow-gold">
                {s.n}
              </div>
              <h3 className="font-display text-xl">{s.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Depoimentos */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Depoimentos" title="Quem já se consultou" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="card-mystic rounded-2xl p-6">
              <div className="mb-3 flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3" />)}
              </div>
              <blockquote className="text-sm leading-relaxed text-muted-foreground">“{t.text}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold text-foreground">{t.name}</span>
                <span className="text-muted-foreground"> · {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
        <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" />
        <div className="space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="card-mystic group rounded-xl px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg">
                {f.q}
                <span className="text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <Moon className="mx-auto mb-6 h-10 w-10 text-gold" />
        <h2 className="font-display text-3xl md:text-4xl">As cartas estão prontas para você</h2>
        <a href={WHATS} target="_blank" rel="noreferrer" className="btn-gold mt-8 inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold">
          <WhatsIcon className="h-5 w-5" /> Agendar Consulta
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-night/80 px-5 py-10 text-center text-sm text-muted-foreground">
        <div className="mb-4 flex justify-center gap-6">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold">Instagram</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-gold">TikTok</a>
        </div>
        <p className="mx-auto max-w-xl text-xs">
          Consultas de Tarot são para entretenimento, autoconhecimento e orientação pessoal.
        </p>
        <p className="mt-3 text-xs">© {new Date().getFullYear()} Arcana Tarot. Todos os direitos reservados.</p>
      </footer>

      {/* WhatsApp flutuante */}
      <a href={WHATS} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-foreground shadow-gold transition-transform hover:scale-110">
        <WhatsIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
