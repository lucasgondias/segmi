import Link from "next/link";

type LogoSpec = {
  id: string;
  name: string;
  concept: string;
  inspiration?: string;
  pros: string[];
  cons: string[];
  bg: "lime" | "dark" | "white";
  width?: number;
  height?: number;
  isWordmark?: boolean;
};

/* ──────────────────────────────────────────────
   V3 — informado por pesquisa de mercado
   ────────────────────────────────────────────── */
const v3Items: LogoSpec[] = [
  {
    id: "10-wordmark-dots",
    name: "Wordmark · checkpoints",
    concept: "Wordmark Geist puro com 2 pontos lime sob o 'i' — sinal de medição/aferição. Sem mark, sem container.",
    inspiration: "Stripe + Linear + Notion — wordmark-first.",
    pros: ["Ausência de símbolo é diferencial radical no SST BR", "Escala em PDF/email/app", "Foco no nome"],
    cons: ["Favicon precisa derivar mark separado (par com 11)", "Depende 100% da tipografia"],
    bg: "dark",
    width: 220,
    height: 60,
    isWordmark: true,
  },
  {
    id: "11-mono-gap",
    name: "Monograma · S com gap",
    concept: "S em dois arcos quebrados por gap horizontal pontilhado — alusão a 'antes/depois da conformidade'. App icon do par com #10.",
    inspiration: "Vercel ▲ + Vanta V.",
    pros: ["Funciona como app icon, badge, watermark", "Conceito carregado (gap = transformação)", "Mark trabalha sozinho"],
    cons: ["S é monograma saturado — execução tem que ser cirúrgica", "Em <16px o gap some"],
    bg: "lime",
  },
  {
    id: "12-checkpoint",
    name: "Checkpoint · canto recortado",
    concept: "Quadrado lime sólido com canto inferior-direito chanfrado em ângulo. Check geométrico interno em carbono. Movimento + validação.",
    inspiration: "Linear arc + Notion N.",
    pros: ["Símbolo geométrico puro, zero clichê SST", "Forte em mono e em cor", "App icon nativo"],
    cons: ["Pode ler como app de produtividade genérico", "Diferenciação vem do contexto"],
    bg: "dark",
  },
  {
    id: "13-layers",
    name: "Camadas · controles de risco",
    concept: "Três barras paralelas com offset — referência a estratos NR-1, hierarquia de controle de risco, 1ª/2ª/3ª linha de defesa. Camada do meio em lime (controle ativo).",
    inspiration: "Stripe parallelogram (linhas que contam história operacional).",
    pros: ["Conta história específica do SST sem capacete", "Vocabulário nativo do SESMT", "Justifica preço premium"],
    cons: ["Pode ler como streaming/telecom em isolamento", "Precisa lockup com nome na 1ª aparição"],
    bg: "dark",
  },
  {
    id: "14-sigma-op",
    name: "Sigma operacional",
    concept: "∑ reinterpretado em ângulos agudos — funciona como S angular + seta de fluxo + estrutura de andaime. Marca de medição central.",
    inspiration: "Mercury orbital (símbolo emprestado e ressignificado).",
    pros: ["Carrega rigor matemático (six-sigma, somatório)", "Ressoa com SESMT que falam KPI/TF/TG", "Premium-tech"],
    cons: ["Cliente leigo não decodifica sigma", "Aceitável só se posicionamento for premium"],
    bg: "dark",
  },
  {
    id: "15-pulse-i",
    name: "Pulse · i vivo",
    concept: "'segm[i]' com 'i' substituído por barra vertical + ponto lime que pulsa em digital. Estático em impresso. Conformidade ao vivo.",
    inspiration: "Datadog mascote + 1Password glyph dentro do wordmark.",
    pros: ["Diferencial agressivo", "Sinaliza monitoramento contínuo (vencimentos, ASOs)", "Conta a tese tech-enabled"],
    cons: ["Custo de execução alto (motion designer)", "Pode envelhecer mal se cafona", "Precisa sistema de marca completo"],
    bg: "dark",
    width: 220,
    height: 60,
    isWordmark: true,
  },
];

/* ──────────────────────────────────────────────
   V2 — exploração inicial (manter como referência)
   ────────────────────────────────────────────── */
const v2Items: LogoSpec[] = [
  { id: "01-shield", name: "Escudo + S", concept: "Container lime + S geométrico. Categoria SST clara.", pros: [], cons: [], bg: "lime" },
  { id: "02-monogram", name: "Monograma contínuo", concept: "S em traço único, Vercel-like.", pros: [], cons: [], bg: "dark" },
  { id: "03-caliper", name: "Calibre", concept: "Arco de medição + marcas de aferição.", pros: [], cons: [], bg: "lime" },
  { id: "04-stack", name: "Stack camadas", concept: "3 camadas formando S — operação + eng + dados.", pros: [], cons: [], bg: "dark" },
  { id: "05-hex", name: "Hexágono inscrito", concept: "Hexágono outline com S inscrito.", pros: [], cons: [], bg: "dark" },
  { id: "06-sigma", name: "Sigma Σ", concept: "Letra grega Σ — somatório, S grego.", pros: [], cons: [], bg: "dark" },
  { id: "07-ring", name: "Anel partido", concept: "Círculo 360° com abertura controlada.", pros: [], cons: [], bg: "lime" },
  { id: "08-bracket", name: "Bracket [S]", concept: "S envolvido em colchetes — sintaxe de código.", pros: [], cons: [], bg: "dark" },
  { id: "09-wordmark", name: "Wordmark v1", concept: "provix. com ponto lime simples.", pros: [], cons: [], bg: "dark", width: 200, height: 50, isWordmark: true },
];

/* ──────────────────────────────────────────────
   Achados da pesquisa
   ────────────────────────────────────────────── */
const findings = [
  { stat: "70%", label: "dos logos SST BR usam azul-corporativo" },
  { stat: "85%", label: "usam sans genérica sem personalidade" },
  { stat: "50%", label: "usam símbolo literal (escudo, capacete, cruz)" },
  { stat: "60%", label: "não escalam em favicon/app icon" },
];

const cliches = [
  "Azul navy/médio (~70%) — Provix some no Google Imagens",
  "Verde-saúde literal (~40%) — vira 'EPI genérico'",
  "Sans neutra Open/Montserrat/Poppins (~85%) — sem voz tipográfica",
  "Escudo, capacete, cruz, alerta (~50%) — placa de sinalização industrial",
  "Sufixo SST embutido (~45%) — algema o nome ao nicho",
];

const gaps = [
  "Wordmark puro com tipografia autoral (Stripe/Linear)",
  "Símbolo geométrico abstrato (Vercel/Linear/Vanta)",
  "Monograma single-letter (Vercel ▲, Mercury, Plaid)",
  "Mark com narrativa conceitual (Stripe stripes, Snyk dog)",
  "Mono + 1 cor de sinal (vs paleta dupla azul+verde do setor)",
];

/* ──────────────────────────────────────────────
   Top 3 final
   ────────────────────────────────────────────── */
const top3 = [
  {
    rank: "🥇",
    id: "10-wordmark-dots",
    name: "Wordmark · checkpoints",
    why: "Sistema base. Em mercado de capacete-e-escudo, ausência de símbolo é o símbolo. Wordmark puro com kerning trabalhado sinaliza 'somos software, não brigada'. Pareia com #11 pra cobrir favicon/app.",
  },
  {
    rank: "🥈",
    id: "11-mono-gap",
    name: "Monograma · S com gap",
    why: "App icon do sistema. Mark independente com narrativa real (gap = transformação). Funciona como badge 'Conformidade Provix' em laudos, watermark, app icon.",
  },
  {
    rank: "🥉",
    id: "13-layers",
    name: "Camadas · controles de risco",
    why: "Mark de marketing/case study. Único que carrega vocabulário nativo do SESMT (hierarquia de controle, linhas de defesa). Justifica preço premium em pitch comercial.",
  },
];

export default function LogosPage() {
  return (
    <main className="min-h-screen px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-widest text-ink-muted transition hover:text-accent-400"
        >
          ← /home
        </Link>

        <header className="mt-8 mb-16 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent-400">
            /logos · v3 · informado por pesquisa
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tightest md:text-5xl">
            Identidade Provix SST.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Auditoria de 18 logos do setor SST BR + benchmarks de 10 marcas B2B premium
            globais (Stripe · Linear · Vercel · Vanta · Snyk · Mercury · Plaid · Notion · Datadog · 1Password).
            Resultado: 6 conceitos novos calibrados pelo gap real do mercado.
          </p>
        </header>

        {/* Síntese da pesquisa */}
        <section className="mb-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-line bg-bg-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent-400">
              /pesquisa · 18 marcas SST
            </p>
            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
              Padrão dominante
            </h3>
            <dl className="mt-5 space-y-3">
              {findings.map((f) => (
                <div key={f.label} className="flex items-baseline gap-3">
                  <dt className="font-mono text-2xl font-semibold text-accent-400 min-w-[3.5rem]">
                    {f.stat}
                  </dt>
                  <dd className="text-xs leading-snug text-ink-muted">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-line bg-bg-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-warn">
              /armadilhas · clichês a evitar
            </p>
            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
              Onde Provix some
            </h3>
            <ul className="mt-5 space-y-2 text-xs leading-snug text-ink-muted">
              {cliches.map((c) => (
                <li key={c} className="border-l-2 border-warn/40 pl-3">{c}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-bg-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-info-400">
              /gap · oportunidade visual
            </p>
            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
              Inexistente no SST BR
            </h3>
            <ul className="mt-5 space-y-2 text-xs leading-snug text-ink-muted">
              {gaps.map((g) => (
                <li key={g} className="border-l-2 border-info-400/40 pl-3">{g}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* V3 — apostas estratégicas */}
        <section className="mb-24">
          <div className="mb-8 flex items-baseline gap-4 border-b border-accent-400/30 pb-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent-400">
              /v3 · apostas estratégicas
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              6 conceitos calibrados pela pesquisa
            </h2>
          </div>
          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Cada um cobre uma tipologia diferente — wordmark, monograma, símbolo geométrico,
            mark narrativo, referência sutil ao setor, e ousada. Inspirações citadas vêm
            de marcas premium B2B reais.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {v3Items.map((l) => (
              <LogoCard key={l.id} logo={l} featured />
            ))}
          </div>
        </section>

        {/* Top 3 final */}
        <section className="mb-24 rounded-2xl border border-accent-400/30 bg-accent-400/5 p-8 md:p-12">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent-400">
            /recomendação · sistema de marca
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tightest md:text-4xl">
            Top 3 — sistema completo.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-ink-muted">
            Não é "escolha um logo". É <span className="text-ink">sistema de marca</span> —
            wordmark base + app icon derivado + mark narrativo de marketing. Cobre
            todas as superfícies sem rebrand futuro.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {top3.map((t) => (
              <div
                key={t.id}
                className="relative overflow-hidden rounded-xl border border-line bg-bg p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{t.rank}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-dim">
                    {t.id}
                  </span>
                </div>
                <div className="mt-6 flex h-32 items-center justify-center rounded-lg border border-line bg-bg-soft">
                  <img
                    src={`/logos/${t.id}.svg`}
                    alt={t.name}
                    className={t.id.includes("wordmark") || t.id.includes("pulse") ? "h-14 w-auto" : "h-20 w-20"}
                  />
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">
                  {t.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{t.why}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-ink-muted">
            <strong className="text-ink">Aposta executiva:</strong> rodar{" "}
            <span className="text-accent-400">10 + 11</span> como sistema base
            (wordmark + monograma derivado), e usar{" "}
            <span className="text-accent-400">13</span> como mark editorial em
            apresentações, capa de proposta e seções de marketing. Custo de execução: 1 designer 2-3 dias.
          </p>
        </section>

        {/* V2 — exploração inicial (referência) */}
        <section>
          <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              /v2 · exploração inicial
            </span>
            <h2 className="font-display text-xl font-semibold tracking-tight text-ink-muted">
              9 direções anteriores · referência
            </h2>
          </div>
          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Iteração antes da pesquisa. Mantidas como contexto — algumas ideias
            (Sigma Σ, Calibre) inspiraram refinamentos da v3.
          </p>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {v2Items.map((l) => (
              <article
                key={l.id}
                className="overflow-hidden rounded-lg border border-line bg-bg-card"
              >
                <div
                  className={`flex h-28 items-center justify-center ${
                    l.bg === "lime"
                      ? "bg-gradient-to-br from-accent-400 to-accent-600"
                      : "bg-bg-soft"
                  }`}
                >
                  <img
                    src={`/logos/${l.id}.svg`}
                    alt={l.name}
                    className={l.isWordmark ? "h-7 w-auto" : "h-12 w-12"}
                  />
                </div>
                <div className="border-t border-line p-3">
                  <p className="font-display text-xs font-semibold tracking-tight">{l.name}</p>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-ink-dim">
                    {l.id}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <p className="mt-16 text-center font-mono text-[11px] uppercase tracking-widest text-ink-dim">
          escolha o ID (ou combinação) e responde — aplico no sistema da landing
        </p>
      </div>
    </main>
  );
}

function LogoCard({ logo, featured = false }: { logo: LogoSpec; featured?: boolean }) {
  return (
    <article className={`overflow-hidden rounded-2xl border bg-bg-card transition ${
      featured ? "border-accent-400/30 hover:border-accent-400/60" : "border-line hover:border-accent-400/40"
    }`}>
      {/* Big preview */}
      <div
        className={`flex h-64 items-center justify-center ${
          logo.bg === "lime"
            ? "bg-gradient-to-br from-accent-400 to-accent-600"
            : logo.bg === "white"
            ? "bg-ink"
            : "bg-bg-soft"
        }`}
      >
        <img
          src={`/logos/${logo.id}.svg`}
          alt={logo.name}
          style={{
            width: logo.isWordmark ? logo.width ?? 220 : 130,
            height: logo.isWordmark ? logo.height ?? 60 : 130,
          }}
        />
      </div>

      {/* Lockup */}
      <div className="border-t border-line bg-bg p-5">
        <div className="flex items-center gap-3 border-b border-line pb-4">
          {logo.isWordmark ? (
            <img src={`/logos/${logo.id}.svg`} alt="" className="h-7 w-auto" />
          ) : (
            <>
              <img src={`/logos/${logo.id}.svg`} alt="" className="h-9 w-9" />
              <div>
                <p className="font-display text-base font-semibold leading-tight">
                  provix<span className="text-accent-400">.</span>{" "}
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">sst</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  Saúde e Segurança Ocupacional
                </p>
              </div>
            </>
          )}
        </div>

        {/* Sizes — só pra symbols */}
        {!logo.isWordmark && (
          <div className="mt-4 flex items-end gap-5">
            <img src={`/logos/${logo.id}.svg`} alt="" className="h-14 w-14" />
            <img src={`/logos/${logo.id}.svg`} alt="" className="h-9 w-9" />
            <img src={`/logos/${logo.id}.svg`} alt="" className="h-6 w-6" />
            <img src={`/logos/${logo.id}.svg`} alt="" className="h-4 w-4" />
          </div>
        )}

        {/* Info */}
        <div className="mt-5">
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-base font-semibold tracking-tight">
              {logo.name}
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-dim">
              {logo.id}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
            {logo.concept}
          </p>

          {logo.inspiration && (
            <p className="mt-3 rounded-md border border-info-400/20 bg-info-400/5 px-3 py-2 font-mono text-[10px] tracking-wide text-info-300">
              ↳ {logo.inspiration}
            </p>
          )}

          {logo.pros.length > 0 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-accent-400">
                  + prós
                </p>
                <ul className="mt-1.5 space-y-0.5 text-[11px] text-ink-muted">
                  {logo.pros.map((p) => (
                    <li key={p} className="leading-snug">— {p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-warn">
                  − contras
                </p>
                <ul className="mt-1.5 space-y-0.5 text-[11px] text-ink-muted">
                  {logo.cons.map((p) => (
                    <li key={p} className="leading-snug">— {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
