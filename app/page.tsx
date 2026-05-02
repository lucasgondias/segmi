import Link from "next/link";

const trainings = [
  { code: "NR-5", title: "CIPA & Assédio", desc: "Comissão Interna de Prevenção de Acidentes e Assédio. Lei 14.457 inclusa.", hours: "20h" },
  { code: "NR-6", title: "EPI", desc: "Uso, conservação e fiscalização de equipamentos de proteção individual.", hours: "8h" },
  { code: "NR-10", title: "Eletricidade", desc: "Básico 40h e SEP 40h, assinado por engenheiro eletricista habilitado.", hours: "40h" },
  { code: "NR-11", title: "Empilhadeira", desc: "Operador certificado para movimentação de cargas e equipamentos.", hours: "16h" },
  { code: "NR-12", title: "Máquinas", desc: "Segurança operacional em máquinas e equipamentos.", hours: "8h" },
  { code: "NR-33", title: "Espaço Confinado", desc: "Trabalhador autorizado e vigia. Supervisor sob parceria.", hours: "16h" },
  { code: "NR-35", title: "Trabalho em Altura", desc: "Capacitação para atividades acima de 2 metros.", hours: "8h" },
  { code: "PTA", title: "Permissão de Trabalho", desc: "Emissão, análise preliminar de risco e controle operacional.", hours: "8h" },
  { code: "AET", title: "Quanti & Quali", desc: "Avaliações ambientais com instrumentação calibrada e laudo de Eng. Seg.", hours: "Sob escopo" },
];

const stats = [
  { value: "<24h", label: "resposta a solicitação de orçamento" },
  { value: "100%", label: "conformidade com NRs do MTE" },
  { value: "S-2240", label: "eventos eSocial entregues prontos" },
  { value: "QR", label: "certificados com validação digital" },
];

export default function HomePage() {
  return (
    <main className="relative">
      {/* NAV */}
      <header className="fixed top-0 z-50 w-full border-b border-line/60 bg-bg/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo className="h-8 w-8" />
            <span className="font-display text-[15px] font-semibold tracking-tight">
              segmi
              <span className="text-accent-400">.</span>
            </span>
          </Link>
          <ul className="hidden gap-8 text-[13px] text-ink-muted md:flex">
            <li><a href="#capacidades" className="transition hover:text-ink">Capacidades</a></li>
            <li><a href="#engenharia" className="transition hover:text-ink">Engenharia</a></li>
            <li><a href="#metodo" className="transition hover:text-ink">Método</a></li>
            <li><a href="#contato" className="transition hover:text-ink">Contato</a></li>
          </ul>
          <a
            href="#contato"
            className="rounded-md bg-accent-400 px-3.5 py-1.5 text-[13px] font-medium text-bg transition hover:bg-accent-300"
          >
            Solicitar orçamento →
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-6 pb-32 pt-12">
          <div className="mx-auto max-w-3xl text-center">
            <a
              href="#capacidades"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-soft/60 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted backdrop-blur transition hover:border-accent-400/40 hover:text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400 animate-pulse-slow" />
              NR-1 atualizada · psicossociais · maio/2026
              <span className="text-ink-dim">→</span>
            </a>

            <h1 className="mt-8 text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tightest md:text-7xl">
              Conformidade{" "}
              <span className="bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 bg-clip-text text-transparent">
                sem fricção.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-ink-muted">
              Segurança do trabalho com método de engenharia. Catálogo completo
              de NRs, laudos técnicos com ART e gestão de conformidade integrada
              ao eSocial.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href="#contato"
                className="group inline-flex items-center gap-2 rounded-md bg-accent-400 px-5 py-3 text-sm font-medium text-bg transition hover:bg-accent-300"
              >
                Falar com especialista
                <span className="transition group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#capacidades"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-bg-soft/40 px-5 py-3 text-sm font-medium text-ink backdrop-blur transition hover:border-accent-400/40"
              >
                Ver capacidades
              </a>
            </div>

            {/* Trust strip — operacional, não logos falsos */}
            <div className="mt-20 grid grid-cols-2 gap-4 text-left sm:grid-cols-4">
              {[
                ["TST", "Técnica registrada MTE"],
                ["Eng. Eletricista", "CREA · NR-10 SEP"],
                ["Eng. Segurança", "ART · LTCAT · PGR"],
                ["Camada Tech", "eSocial · BI · IA"],
              ].map(([role, detail]) => (
                <div key={role} className="rounded-lg border border-line bg-bg-soft/30 px-4 py-3 backdrop-blur">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent-400">{role}</p>
                  <p className="mt-1 text-xs text-ink-muted">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAPACIDADES — Bento */}
      <section id="capacidades" className="relative border-t border-line/60 bg-bg-soft/40">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-widest text-accent-400">
                /capacidades
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tightest md:text-5xl">
                Catálogo completo de<br />treinamentos regulamentares.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              Programa executado por instrutores credenciados, com material
              didático digital, certificado validável e geração automática
              do evento eSocial S-2240.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trainings.map((t) => (
              <article
                key={t.code}
                className="glow-border group relative overflow-hidden rounded-xl border border-line bg-bg-card p-6 transition hover:bg-bg-card/60"
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-md border border-accent-400/20 bg-accent-400/10 px-2 py-1 font-mono text-[11px] font-semibold tracking-wider text-accent-300">
                    {t.code}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-ink-dim">{t.hours}</span>
                </div>
                <h3 className="mt-8 font-display text-[17px] font-semibold tracking-tight text-ink">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t.desc}</p>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-accent-400 opacity-0 transition group-hover:opacity-100">
                  Detalhes
                  <span>→</span>
                </div>
                <div className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition group-hover:opacity-100">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent-400/[0.06] to-transparent" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGENHARIA — Split */}
      <section id="engenharia" className="relative border-t border-line/60">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-28 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent-400">
              /engenharia
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tightest md:text-5xl">
              Avaliações com laudo<br />assinado, ART emitida.
            </h2>
            <p className="mt-6 text-pretty text-[15px] leading-relaxed text-ink-muted">
              Diagnóstico técnico do ambiente com instrumentação calibrada
              e visita executada por engenheiro de segurança. Documentação
              aceita pelo MTE, INSS e auditorias internas.
            </p>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {[
                "Ruído ocupacional · dosimetria",
                "Exposição a calor · IBUTG",
                "Agentes químicos & poeiras",
                "Iluminância e ergonomia · AET",
                "PGR · NR-1 atualizada 2026",
                "LTCAT · INSS aposentadoria especial",
                "Insalubridade · NR-15",
                "Periculosidade · NR-16",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-line bg-bg-card px-4 py-3 text-sm text-ink"
                >
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Stat card */}
          <div className="relative">
            <div className="glow-border rounded-2xl border border-line bg-gradient-to-br from-bg-card to-bg-soft p-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent-400">/sla</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                Operação enxuta,<br />resposta rastreável.
              </h3>
              <dl className="mt-10 grid grid-cols-2 gap-y-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-mono text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                      <span className="bg-gradient-to-br from-accent-200 to-accent-500 bg-clip-text text-transparent">
                        {s.value}
                      </span>
                    </dt>
                    <dd className="mt-2 max-w-[18ch] text-xs leading-relaxed text-ink-muted">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 border-t border-line pt-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-info-400">
                  /tech
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Camada própria de gestão: dashboard de vencimentos, alertas
                  WhatsApp, geração assistida de PGR/LTCAT e radar de risco eSocial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTODO */}
      <section id="metodo" className="relative border-t border-line/60 bg-bg-soft/40">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="mb-16 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent-400">/metodo</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tightest md:text-5xl">
              Do diagnóstico técnico<br />à entrega documental.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {[
              ["01", "Diagnóstico", "Mapeamos NRs aplicáveis, fatores de risco e gaps de conformidade. Visita técnica documentada."],
              ["02", "Planejamento", "Cronograma in company com turmas dimensionadas e priorização por criticidade regulatória."],
              ["03", "Execução", "Instrutores credenciados, material didático digital, prática supervisionada e registro fotográfico."],
              ["04", "Entrega", "Certificado validável, evento eSocial S-2240 e relatório executivo de conformidade."],
            ].map(([n, t, d]) => (
              <div key={n} className="bg-bg p-7">
                <span className="font-mono text-xs text-accent-400">{n}</span>
                <h3 className="mt-6 font-display text-[15px] font-semibold tracking-tight">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contato" className="relative border-t border-line/60">
        <div className="mx-auto max-w-4xl px-6 py-32 text-center">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent-400">/contato</span>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-tight tracking-tightest md:text-6xl">
            Vamos estruturar a<br />
            <span className="bg-gradient-to-br from-accent-200 to-accent-500 bg-clip-text text-transparent">
              conformidade da sua operação.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[15px] text-ink-muted">
            Diagnóstico inicial sem custo. Proposta técnica detalhada em
            até 24 horas úteis, alinhada ao seu CNAE e quadro de funcionários.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:contato@segmi.com.br"
              className="rounded-md bg-accent-400 px-6 py-3 text-sm font-medium text-bg transition hover:bg-accent-300"
            >
              contato@segmi.com.br
            </a>
            <a
              href="tel:+5511999999999"
              className="rounded-md border border-line bg-bg-soft px-6 py-3 text-sm font-medium transition hover:border-accent-400/40"
            >
              (11) 99999-9999
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-line/60 bg-bg-soft/40">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <Logo className="h-7 w-7" />
            <span className="font-display text-sm font-semibold">
              segmi<span className="text-accent-400">.</span>
            </span>
          </div>
          <p className="font-mono text-[11px] tracking-wide text-ink-dim">
            © {new Date().getFullYear()} SEGMI · CONFORMIDADE SEM FRICÇÃO · CNPJ 00.000.000/0001-00
          </p>
        </div>
      </footer>
    </main>
  );
}

/* ──────────────────────────────────────────────
   Logo — escudo geométrico minimalista com "S"
   ────────────────────────────────────────────── */
function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <defs>
        <linearGradient id="segmi-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#BEF264" />
          <stop offset="1" stopColor="#65A30D" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#segmi-grad)" />
      <path
        d="M11 12.5c0-1.5 1.3-2.5 3-2.5h4c1.6 0 3 1 3 2.5M21 19.5c0 1.5-1.4 2.5-3 2.5h-4c-1.7 0-3-1-3-2.5M11 12.5c0 1.4 1.3 2.2 3 2.5l4 .5c1.7.3 3 1.1 3 2.5"
        stroke="#0A1410"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
