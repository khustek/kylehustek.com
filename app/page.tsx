export default function Home() {
  const strengths = [
    "Product Strategy",
    "Cross-Functional Leadership",
    "Relationship Building",
    "People/Team Collaboration",
    "Communication",
    "Ad Tech Domain Expertise",
  ];

  const foundation = [
    { company: "Ampersand", role: "Account Executive", dates: "Jan 2017 — Aug 2022" },
    { company: "UM Worldwide", role: "Senior Investment Associate", dates: "Mar 2012 — Jan 2017" },
    { company: "Omnicom Media Group", role: "Media Buyer", dates: "Apr 2010 — Mar 2012" },
    { company: "PHD USA", role: "Assistant Media Planner / Buyer", dates: "2006 — 2009" },
  ];

  const process = [
    { number: "01", title: "Understand", text: "Talk to users and observe the real workflow." },
    { number: "02", title: "Define", text: "Identify the real problem worth solving." },
    { number: "03", title: "Align", text: "Bring Engineering, QA, and stakeholders into the solution." },
    { number: "04", title: "Build", text: "Turn the problem into clear requirements and a clear path to delivery." },
    { number: "05", title: "Launch", text: "Communicate early, train users, and document the change." },
    { number: "06", title: "Learn", text: "Keep the feedback loop open and continuously improve." },
  ];

  const caseStudies = [
    {
      eyebrow: "ACTIVE DAYS",
      title: "Automating Schedule Building",
      problem:
        "Sales and Operations were rebuilding schedules manually whenever dayparts changed, often requiring dozens of repetitive adjustments. Losing track during line building could mean starting portions of the process over.",
      ownership:
        "Identified the workflow problem and originated the product concept. Defined the desired experience, gathered requirements, wrote user stories and specifications, and partnered with Engineering and QA through development, testing, and launch.",
      solution:
        "Created a streamlined scheduling experience that allows users to start with avails, define hiatus days or weeks, customize schedule areas, and automatically remove spots that fall outside established criteria.",
      impact:
        "Reduced a process that could require roughly 100 manual adjustments to a single streamlined action. Used multiple times each day by Sales and Operations, saving approximately 20–40 minutes per WIP.",
      beforeTop: "~100",
      beforeLabel: "Manual adjustments",
      afterTop: "1",
      afterLabel: "Streamlined action",
      metric: "20–40",
      metricLabel: "minutes saved per WIP",
    },
    {
      eyebrow: "POLITICAL ADVERTISING",
      title: "Streamlining Political Advertising Workflows",
      problem:
        "Political advertising workflows required too many manual steps and frequent trips outside the platform to gather information, creating unnecessary work for Sales and Operations.",
      ownership:
        "Served as the primary product contact between stakeholders and Engineering. Translated business needs into product requirements, shaped the solution, and guided implementation from discovery through delivery.",
      solution:
        "Automated multiple workflow steps, brought key information directly into the platform, prefilled data where possible, and improved status visibility throughout the process.",
      impact:
        "Stakeholders reported an estimated 30% reduction in required workforce effort, with expected long-term savings reaching hundreds of thousands of dollars in salary costs across future political cycles.",
      beforeTop: "Manual",
      beforeLabel: "& outside the platform",
      afterTop: "Automated",
      afterLabel: "& in-platform",
      metric: "~30%",
      metricLabel: "reduction in required workforce effort",
    },
    {
      eyebrow: "PLATFORM MODERNIZATION",
      title: "Application Modernization & Risk Reduction",
      problem:
        "A security incident exposed a fragmented application landscape with limited visibility into what many legacy tools did, who owned them, who still used them, or whether they were still needed.",
      ownership:
        "Took ownership of much of the modernization effort by identifying legacy applications, documenting purpose and ownership, locating active users, and evaluating whether each tool should be retired, consolidated, rebuilt, or moved into the core platform.",
      solution:
        "Worked with stakeholders and Engineering to preserve the functionality users still needed while rebuilding or consolidating it into a more modern, consistent, and easier-to-maintain platform experience.",
      impact:
        "Helped retire more than 20 applications, reducing unsupported and duplicate tooling, lowering maintenance and security risk, simplifying future support, and creating a more consistent experience across the platform.",
      beforeTop: "Legacy",
      beforeLabel: "disconnected applications",
      afterTop: "Modern",
      afterLabel: "consolidated platform",
      metric: "20+",
      metricLabel: "applications helped retire",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-[#0b1628]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07101f]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight">Kyle Hustek</span>
            <span className="hidden h-5 w-px bg-white/30 sm:block" />
            <span className="hidden text-sm text-slate-300 sm:block">Senior Product Manager</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#about">About</a>
            <a className="transition hover:text-white" href="#philosophy">Product Philosophy</a>
            <a className="transition hover:text-white" href="#experience">Experience</a>
            <a className="transition hover:text-white" href="#work">Work</a>
            <a className="transition hover:text-white" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[360px_1fr]">
          <div className="relative min-h-[420px] overflow-hidden bg-slate-100 lg:min-h-[540px]">
            <img src="/kyle-headshot.png" alt="Kyle Hustek, Senior Product Manager" className="absolute inset-0 h-full w-full object-cover object-center" />
          </div>

          <div className="grid gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[1fr_250px] lg:px-12 lg:py-14">
            <div>
              <h1 className="max-w-3xl text-4xl font-black tracking-[-0.045em] text-[#07101f] sm:text-5xl lg:text-[3.55rem] lg:leading-[1.04]">
                I build products that make complex work{" "}
                <span className="text-blue-600">simpler, faster, and more impactful.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600">
                Senior Product Manager with deep advertising and media experience, focused on turning complex workflows and real user needs into practical products that save time and improve how teams work.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#work" className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">View My Work →</a>
                <a href="#experience" className="rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">View Experience</a>
                <a
                  href="/Kyle-Hustek-Resume.docx"
                  download
                  className="rounded-lg border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Download Résumé ↓
                </a>
              </div>

              <div id="about" className="mt-8 max-w-xl rounded-2xl bg-slate-50 p-5">
                <div className="text-4xl font-black leading-none text-blue-500">“</div>
                <p className="-mt-1 text-xl font-bold leading-7 text-[#07101f]">
                  I spent years <span className="text-blue-600">using</span> advertising workflows before I started <span className="text-blue-600">building</span> them.
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  That firsthand experience helps bridge the gap between users, stakeholders, and technical teams — making it easier to understand the real problem and build solutions people actually want to use.
                </p>
              </div>
            </div>

            <div className="self-start rounded-3xl bg-slate-50 p-6">
              <div className="relative space-y-8 before:absolute before:bottom-4 before:left-[17px] before:top-4 before:w-px before:bg-slate-300">
                <div className="relative flex gap-4">
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">01</div>
                  <div><p className="text-xs font-bold text-slate-500">2006–2022</p><p className="mt-1 text-sm font-semibold">Advertising Sales &amp; Media Investment</p></div>
                </div>
                <div className="relative flex gap-4">
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">02</div>
                  <div><p className="text-xs font-bold text-slate-500">2022–Present</p><p className="mt-1 text-sm font-semibold">Product Management in Ad Tech</p></div>
                </div>
                <div className="relative flex gap-4">
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">03</div>
                  <div><p className="text-xs font-bold text-slate-500">ALWAYS</p><p className="mt-1 text-sm font-semibold">User First</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="philosophy" className="bg-[#07101f] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-blue-300">HOW I SOLVE PROBLEMS</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight">Start with the user and simplify the experience.</h2>
            </div>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-6">
              {process.map((step, index) => (
                <div key={step.number} className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-sm font-bold text-blue-200">{step.number}</div>
                  {index < process.length - 1 ? <span className="absolute left-14 top-5 hidden text-slate-500 lg:block">→</span> : null}
                  <h3 className="mt-4 text-sm font-bold">{step.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-400">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-blue-700">
                HOW I LEAD
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                Good products are built by teams that want to work together.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Create an environment where people feel valued, understand why the work matters,
                and have the space to do their best work.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="text-sm font-bold text-blue-700">01</div>
              <h3 className="mt-4 text-xl font-bold">Build Trust</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Recognize contributions, give credit before taking it, and make everyone involved
                feel like part of the team. Strong trust creates stronger partnerships and more
                invested teams.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="text-sm font-bold text-blue-700">02</div>
              <h3 className="mt-4 text-xl font-bold">Protect the Team&apos;s Time</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Keep meetings purposeful and avoid filling calendars with conversations that
                don&apos;t need to happen. Protect focused time for meaningful work and better
                decisions.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="text-sm font-bold text-blue-700">03</div>
              <h3 className="mt-4 text-xl font-bold">Create Positive Energy</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Recognize wins, thank people for their work, and bring some lightheartedness into
                the room. Serious work can still happen in an environment people enjoy being
                part of.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="text-sm font-bold text-blue-700">04</div>
              <h3 className="mt-4 text-xl font-bold">Look Beyond the Backlog</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Find friction, risk, and inefficiencies before they become formal requests. Take
                ownership beyond the boundaries of the title when there&apos;s an opportunity to
                make the product or organization better.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#f7f9fc]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-blue-700">FEATURED CASE STUDIES</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Product work with measurable impact.</h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.slice(0, 2).map((item) => (
              <article key={item.title} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
                <div className="p-7 sm:p-8">
                  <p className="text-xs font-bold tracking-[0.15em] text-blue-700">{item.eyebrow}</p>
                  <div
                    className={
                      item.eyebrow === "POLITICAL ADVERTISING"
                        ? "mt-3 grid gap-6 md:grid-cols-[1fr_230px]"
                        : "mt-3 grid gap-6 md:grid-cols-[1fr_190px]"
                    }
                  >
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h3>
                      <div className="mt-4">
                        <p className="text-[10px] font-bold tracking-[0.14em] text-slate-400">PROBLEM</p>
                        <p className="mt-2 text-sm leading-7 text-slate-600">{item.problem}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-slate-50 p-4 text-center">
                        <p className="text-[10px] font-bold tracking-[0.14em] text-slate-400">BEFORE</p>
                        <p
                          className={
                            item.eyebrow === "POLITICAL ADVERTISING"
                              ? "mt-3 text-base font-black leading-tight"
                              : "mt-3 text-2xl font-black"
                          }
                        >
                          {item.beforeTop}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{item.beforeLabel}</p>
                      </div>
                      <div
                        className={
                          item.eyebrow === "POLITICAL ADVERTISING"
                            ? "rounded-2xl bg-emerald-50 px-3 py-4 text-center"
                            : "rounded-2xl bg-emerald-50 p-4 text-center"
                        }
                      >
                        <p className="text-[10px] font-bold tracking-[0.14em] text-emerald-700">AFTER</p>
                        <p
                          className={
                            item.eyebrow === "POLITICAL ADVERTISING"
                              ? "mt-3 whitespace-nowrap text-[13px] font-black leading-tight text-emerald-700"
                              : "mt-3 text-2xl font-black text-emerald-700"
                          }
                        >
                          {item.afterTop}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-emerald-800">{item.afterLabel}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-7 border-t border-slate-100 pt-6">
                    <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                      <div className="text-4xl font-black tracking-[-0.04em] text-blue-700">{item.metric}</div>
                      <div className="max-w-[220px] pb-1 text-sm font-semibold leading-5 text-slate-700">{item.metricLabel}</div>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl bg-slate-50 px-4 py-4">
                        <p className="text-[10px] font-bold tracking-[0.14em] text-blue-700">OWNERSHIP</p>
                        <p className="mt-2 text-xs leading-5 text-slate-600">{item.ownership}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-50 px-4 py-4">
                        <p className="text-[10px] font-bold tracking-[0.14em] text-blue-700">SOLUTION</p>
                        <p className="mt-2 text-xs leading-5 text-slate-600">{item.solution}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-50 px-4 py-4">
                        <p className="text-[10px] font-bold tracking-[0.14em] text-blue-700">IMPACT</p>
                        <p className="mt-2 text-xs leading-5 text-slate-600">{item.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <article className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
            <div className="grid gap-8 p-7 sm:p-8 lg:grid-cols-[1fr_300px]">
              <div>
                <p className="text-xs font-bold tracking-[0.15em] text-blue-700">{caseStudies[2].eyebrow}</p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{caseStudies[2].title}</h3>
                <div className="mt-4 max-w-3xl">
                  <p className="text-[10px] font-bold tracking-[0.14em] text-slate-400">PROBLEM</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{caseStudies[2].problem}</p>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 px-4 py-4">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-blue-700">OWNERSHIP</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{caseStudies[2].ownership}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-4">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-blue-700">SOLUTION</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{caseStudies[2].solution}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-4">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-blue-700">IMPACT</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{caseStudies[2].impact}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 self-start">
                <div className="rounded-2xl bg-slate-50 p-5 text-center">
                  <p className="text-[10px] font-bold tracking-[0.14em] text-slate-400">BEFORE</p>
                  <p className="mt-3 text-2xl font-black">{caseStudies[2].beforeTop}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{caseStudies[2].beforeLabel}</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-5 text-center">
                  <p className="text-[10px] font-bold tracking-[0.14em] text-blue-700">AFTER</p>
                  <p className="mt-3 text-2xl font-black text-blue-700">{caseStudies[2].afterTop}</p>
                  <p className="mt-1 text-xs leading-5 text-blue-800">{caseStudies[2].afterLabel}</p>
                </div>
                <div className="col-span-2 rounded-2xl bg-[#07101f] p-5 text-white">
                  <div className="text-4xl font-black tracking-[-0.04em] text-blue-300">{caseStudies[2].metric}</div>
                  <p className="mt-1 text-sm font-semibold text-slate-200">{caseStudies[2].metricLabel}</p>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-7 rounded-3xl border border-blue-100 bg-blue-50 px-7 py-6">
            <p className="text-xs font-bold tracking-[0.16em] text-blue-700">PRODUCT PRINCIPLE</p>
            <p className="mt-2 max-w-3xl text-lg font-semibold leading-7 text-[#07101f]">
              I don&apos;t treat a stakeholder request as the solution. I start with the problem, understand the user, and work with Engineering and QA to find the best outcome for the product and the company.
            </p>
          </div>
        </div>
      </section>

      <section id="experience" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-blue-700">EXPERIENCE</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">Product leadership built on industry experience.</h2>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700">◆</div>
              <h3 className="mt-5 text-xl font-bold">Product Management</h3>
              <div className="mt-6 space-y-5">
                <div><p className="font-bold">Senior Product Manager</p><p className="mt-1 text-sm text-slate-500">Aug 2025 — Present</p></div>
                <div><p className="font-bold">Product Manager</p><p className="mt-1 text-sm text-slate-500">Aug 2022 — Aug 2025</p></div>
              </div>
              <div className="mt-7 space-y-4">
                <p className="text-sm leading-6 text-slate-600">
                  Lead product discovery, workflow modernization, stakeholder alignment, and delivery across advertising technology products. Regularly identify problems beyond the immediate roadmap, translate complex business needs into clear product direction, and partner closely with Engineering and QA from discovery through launch.
                </p>
                <p className="text-sm leading-6 text-slate-600">
                  Introduce and champion new product ideas each year, identifying opportunities beyond incoming requests and helping turn them into actionable initiatives.
                </p>
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">↗</div>
              <h3 className="mt-5 text-xl font-bold">Advertising &amp; Media Foundation</h3>
              <div className="mt-6 space-y-4">
                {foundation.map((item) => (
                  <div key={`${item.company}-${item.role}`} className="flex items-start justify-between gap-4">
                    <div><p className="text-sm font-bold">{item.company}</p><p className="mt-0.5 text-xs text-slate-500">{item.role}</p></div>
                    <p className="whitespace-nowrap text-[11px] font-semibold text-slate-400">{item.dates}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-50 text-violet-700">★</div>
              <h3 className="mt-5 text-xl font-bold">Core Strengths</h3>
              <div className="mt-6 space-y-4">
                {strengths.map((strength) => (
                  <div key={strength} className="flex items-center gap-3"><span className="text-blue-600">✓</span><span className="text-sm font-semibold text-slate-700">{strength}</span></div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 pb-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <details className="group overflow-hidden rounded-2xl bg-[#07101f] text-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 [&::-webkit-details-marker]:hidden">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-lg">○</div>
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-blue-300">OUTSIDE OF WORK</p>
                  <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-200">
                    Outside of work, I&apos;m usually spending time with family, getting into a good story,
                    trying somewhere new to eat, or learning how to build something I didn&apos;t know how
                    to build before.
                  </p>
                </div>
              </div>
              <span className="text-2xl transition duration-300 group-open:rotate-45">+</span>
            </summary>

            <div className="border-t border-white/10 px-6 py-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-white/[0.05] p-5">
                  <h3 className="font-bold">Family &amp; Sports</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Family is a big part of my life. I spend a lot of time with my nieces and nephews,
                    and I especially enjoy going to my nephew&apos;s sporting events. I&apos;m also a big
                    baseball fan and always enjoy having a game on or finding a reason to get to the ballpark.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.05] p-5">
                  <h3 className="font-bold">Food &amp; Traditions</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    One of my favorite things to do is go out with my dad and try to find the best burger
                    around. We&apos;re always looking for a new place to try, and over time it&apos;s become
                    less about the burger and more about having something we enjoy doing together.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.05] p-5">
                  <h3 className="font-bold">Movies, Games &amp; Stories</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    I love getting pulled into a good story, whether that&apos;s a movie, a TV series I can
                    binge, a video game, or an audiobook. I&apos;m always looking for the next thing that
                    completely grabs my attention.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.05] p-5">
                  <h3 className="font-bold">Learning &amp; Building</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    I&apos;m naturally curious and like figuring out how things work. Lately, that&apos;s meant
                    learning more about AI, building this website, and experimenting with mobile apps and new
                    product ideas. I really enjoy going from &quot;I have no idea how to do this&quot; to actually
                    creating something that works.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.05] p-5 md:col-span-2">
                  <h3 className="font-bold">Travel &amp; New Experiences</h3>
                  <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-300">
                    I&apos;ve started traveling more and want to keep exploring. I enjoy discovering
                    places I haven&apos;t been before, trying local food, and getting outside of my normal routine.
                  </p>
                </div>
              </div>
            </div>
          </details>
        </div>
      </section>

      <section id="contact" className="bg-[#07101f] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 py-12 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-blue-300">LET&apos;S CONNECT</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Better products. Better ways of working.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Always open to conversations about product leadership, advertising technology, workflow modernization, and opportunities to simplify complex work for the people doing it every day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/kyle-hustek-a032b017/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-500"
            >
              Connect on LinkedIn →
            </a>
            <a
              href="/Kyle-Hustek-Resume.docx"
              download
              className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Download Résumé ↓
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
