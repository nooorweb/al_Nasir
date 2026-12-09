import { useCourses, courseMoney as formatFee } from "./CourseCatalog";

export function HostelRhythmDiagram() {
  const stages = [
    { step: "Morning", detail: "Structured classes & grammar practice" },
    { step: "Midday", detail: "Courtyard group speaking circles" },
    { step: "Afternoon", detail: "Listening, vocabulary & stage fluency" },
    { step: "Evening", detail: "24-hour hostel English environment" },
  ];

  return (
    <div className="theme-card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-card-border pb-5">
        <div>
          <h3 className="font-heading text-xl font-bold text-navy">
            Daily 24-Hour English Immersion Cycle
          </h3>
          <p className="mt-1 text-sm text-body">
            Designed for residential students arriving from across Pakistan.
          </p>
        </div>
        <svg viewBox="0 0 84 44" fill="none" aria-hidden="true" className="h-10 w-20 text-primary">
          <rect x="2" y="18" width="16" height="24" rx="4" fill="rgb(var(--color-linen))" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24" y="10" width="16" height="32" rx="4" fill="rgb(var(--color-accent))" fillOpacity="0.45" stroke="rgb(var(--color-navy))" strokeWidth="1.5" />
          <rect x="46" y="4" width="16" height="38" rx="4" fill="rgb(var(--color-primary))" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <rect x="68" y="14" width="14" height="28" rx="4" fill="rgb(var(--color-navy))" />
        </svg>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((item, idx) => (
          <div
            key={item.step}
            className="relative rounded-xl border border-card-border bg-surface p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-primary">
                0{idx + 1}
              </span>
              <span className="h-2 w-2 rounded-full bg-accent-deep" aria-hidden="true" />
            </div>
            <p className="mt-3 font-heading text-base font-bold text-navy">{item.step}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-body">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KidsPhaseRoadmap() {
  const { courses } = useCourses();
  const kids = courses?.find(course => course.billing_basis === "phase");
  const rows = [1,2,3,4].map(phase => ({ label: "Phase " + phase, amount: phase === 1 ? kids?.fee ?? null : null, frequency: "3 months", announcement: "To be announced" }));

  return (
    <div className="theme-card p-6 sm:p-8">
      <div className="flex flex-col gap-3 border-b border-card-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-heading text-xl font-bold text-navy">
            Four-Phase Progression (One Year)
          </h3>
          <p className="mt-1 text-sm text-body">
            Four 3-month phases structured step by step for young learners.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-surfaceTotal px-3.5 py-1 text-xs font-semibold text-navy ring-1 ring-totalBorder">
          Phase 1 published: {formatFee(rows[0].amount)}
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((row, index) => {
          const isPublished = row.amount !== null;
          return (
            <div
              key={row.label}
              className={`flex flex-col justify-between rounded-xl border p-4 ${
                isPublished
                  ? "border-primary/35 bg-primary/[0.04]"
                  : "border-dashed border-border bg-surface/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-base font-bold text-navy">{row.label}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                      isPublished ? "bg-primary text-white" : "bg-linen text-mutedText"
                    }`}
                  >
                    {index + 1}/4
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-mutedText">{row.frequency}</p>
              </div>
              <div className="mt-5 border-t border-card-border pt-3">
                {isPublished ? (
                  <p className="font-heading text-lg font-bold tabular-nums text-navy">
                    {formatFee(row.amount)}
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-mutedText">{row.announcement}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function OnlineReachDiagram() {
  const { courses } = useCourses();
  return (
    <div className="editorial-panel p-6 sm:p-8">
      <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h3 className="font-heading text-xl font-bold text-navy">
            Connected from Chakdara to Cities &amp; Countries Worldwide
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-body">
            Choose a 2-month, 3-month, or 6-month online course package—structured for learners who
            cannot attend physical classes in Chakdara.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {(courses || []).filter(course => course.mode === "online").map((course) => ({ label: course.duration || course.name, amount: course.fee })).map((row) => (
              <span
                key={row.label}
                className="inline-flex items-center gap-2 rounded-full border border-card-border bg-white px-3.5 py-1.5 text-xs font-semibold text-navy"
              >
                <span>{row.label}</span>
                <span className="text-primary tabular-nums">{formatFee(row.amount)}</span>
              </span>
            ))}
          </div>
        </div>

        <svg
          viewBox="0 0 320 170"
          fill="none"
          role="img"
          aria-label="Diagram connecting Chakdara Academy hub to online learners in multiple cities and countries"
          className="h-auto w-full rounded-xl border border-card-border bg-white p-3"
        >
          <path
            d="M160 85 C115 85, 92 48, 56 44 M160 85 C115 85, 94 122, 56 126 M160 85 C205 85, 228 48, 264 44 M160 85 C205 85, 226 122, 264 126"
            stroke="#1850BA"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeOpacity="0.6"
          />
          <circle cx="56" cy="44" r="14" fill="#EFECE3" stroke="#132347" strokeWidth="1.5" />
          <circle cx="56" cy="126" r="14" fill="#EFECE3" stroke="#132347" strokeWidth="1.5" />
          <circle cx="264" cy="44" r="14" fill="#EFECE3" stroke="#132347" strokeWidth="1.5" />
          <circle cx="264" cy="126" r="14" fill="#EFECE3" stroke="#132347" strokeWidth="1.5" />
          <circle cx="56" cy="44" r="4.5" fill="#1850BA" />
          <circle cx="56" cy="126" r="4.5" fill="#1850BA" />
          <circle cx="264" cy="44" r="4.5" fill="#1850BA" />
          <circle cx="264" cy="126" r="4.5" fill="#1850BA" />
          <rect x="114" y="59" width="92" height="52" rx="12" fill="#132347" />
          <text x="160" y="82" textAnchor="middle" fill="#FEC961" fontSize="11" fontWeight="700" fontFamily="var(--font-bricolage), sans-serif">
            AL-NASR
          </text>
          <text x="160" y="97" textAnchor="middle" fill="#FAF9F5" fontSize="8.5" fontFamily="var(--font-lexend), sans-serif">
            Chakdara Hub
          </text>
        </svg>
      </div>
    </div>
  );
}

export function IeltsSkillCompass() {
  const skills = [
    { name: "Speaking", desc: "Fluency, pronunciation & live interview confidence" },
    { name: "Listening", desc: "Focused comprehension & accent familiarity" },
    { name: "Reading", desc: "Academic & general passages under time control" },
    { name: "Writing", desc: "Structured tasks, clarity & band-aligned coaching" },
  ];

  return (
    <div className="theme-card p-6 sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <svg
          viewBox="0 0 240 240"
          fill="none"
          role="img"
          aria-label="Four IELTS skills: Speaking, Listening, Reading, and Writing"
          className="mx-auto h-52 w-52"
        >
          <circle cx="120" cy="120" r="102" fill="#FAF9F5" stroke="#DFDACE" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="68" fill="none" stroke="#1850BA" strokeOpacity="0.2" strokeDasharray="4 4" />
          <path d="M120 18v204M18 120h204" stroke="#DFDACE" strokeWidth="1.2" />
          <circle cx="120" cy="120" r="32" fill="#132347" />
          <text x="120" y="124" textAnchor="middle" fill="#FEC961" fontSize="12" fontWeight="700" fontFamily="var(--font-bricolage), sans-serif">
            IELTS
          </text>
          <rect x="78" y="24" width="84" height="24" rx="12" fill="#FFFFFF" stroke="#132347" strokeWidth="1.3" />
          <text x="120" y="40" textAnchor="middle" fill="#132347" fontSize="10" fontWeight="600">Speaking</text>
          <rect x="78" y="192" width="84" height="24" rx="12" fill="#FFFFFF" stroke="#132347" strokeWidth="1.3" />
          <text x="120" y="208" textAnchor="middle" fill="#132347" fontSize="10" fontWeight="600">Writing</text>
          <rect x="8" y="108" width="70" height="24" rx="12" fill="#FFFFFF" stroke="#132347" strokeWidth="1.3" />
          <text x="43" y="124" textAnchor="middle" fill="#132347" fontSize="10" fontWeight="600">Reading</text>
          <rect x="162" y="108" width="70" height="24" rx="12" fill="#FFFFFF" stroke="#132347" strokeWidth="1.3" />
          <text x="197" y="124" textAnchor="middle" fill="#132347" fontSize="10" fontWeight="600">Listening</text>
        </svg>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.name} className="rounded-xl border border-card-border bg-surface p-4">
              <p className="font-heading text-base font-bold text-navy">{skill.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-body">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
