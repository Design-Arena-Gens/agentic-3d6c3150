"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  type AnalysisInput,
  type MonetizationGoal,
  analyzeNiches,
  getTopRecommendation,
} from "@/lib/niche-analysis";

type FormState = {
  interestsInput: string;
  timePerWeek: number;
  monetizationGoal: MonetizationGoal;
};

const defaultState: FormState = {
  interestsInput: "career development, leadership, mental health, productivity, ai automation",
  timePerWeek: 8,
  monetizationGoal: "$2000/month",
};

const goalCopy: Record<MonetizationGoal, string> = {
  "$500/month": "Intentional side income with steady momentum",
  "$2000/month": "Sustainable creator-operator income target",
  "$5000/month": "Aggressive monetization with premium offers",
  "maximum growth": "Audience-first growth with reinvested revenue",
};

const parseInterests = (value: string) =>
  value
    .split(/,|;/)
    .map((item) => item.trim())
    .filter(Boolean);

const SectionCard = ({
  title,
  children,
  accent = false,
}: {
  title: string;
  children: React.ReactNode;
  accent?: boolean;
}) => (
  <section
    className={`rounded-3xl border border-white/10 bg-white/70 p-6 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.4)] backdrop-blur ${
      accent ? "border-l-4 border-sky-500/80" : ""
    }`}
  >
    <h2 className="text-lg font-semibold tracking-tight text-slate-900">{title}</h2>
    <div className="mt-4 text-sm text-slate-600">{children}</div>
  </section>
);

export default function Home() {
  const [formState, setFormState] = useState<FormState>(defaultState);
  const [submittedState, setSubmittedState] = useState<FormState>(defaultState);

  const analysisInput: AnalysisInput = useMemo(
    () => ({
      interests: parseInterests(submittedState.interestsInput),
      timePerWeek: submittedState.timePerWeek,
      monetizationGoal: submittedState.monetizationGoal,
    }),
    [submittedState],
  );

  const analyses = useMemo(() => analyzeNiches(analysisInput), [analysisInput]);
  const topPick = getTopRecommendation(analyses);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedState(formState);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-sky-900 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 pb-16 pt-10 md:px-10 lg:px-16">
        <header className="space-y-6 rounded-3xl border border-white/10 bg-white/10 px-8 py-10 text-white shadow-[0_25px_80px_-30px_rgba(56,189,248,0.45)] backdrop-blur">
          <p className="text-sm uppercase tracking-[0.4em] text-sky-200">YouTube Opportunity Lab</p>
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Identify the most profitable low-competition motivational speech niche tailored to you.
          </h1>
          <p className="max-w-2xl text-base text-slate-200">
            Input your strengths and goals, then review a battle-tested set of niches with
            competition analysis, monetization timelines, and five underserved micro-niches per
            category so you can launch with confidence.
          </p>
        </header>

        <main className="grid flex-1 grid-cols-1 gap-8 lg:grid-cols-[370px_minmax(0,1fr)]">
          <form
            onSubmit={handleSubmit}
            className="flex h-max flex-col gap-6 rounded-3xl border border-white/10 bg-white/90 p-6 shadow-[0_25px_70px_-30px_rgba(15,23,42,0.35)] backdrop-blur"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                What topics light you up or align with your expertise?
              </label>
              <textarea
                className="h-28 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                value={formState.interestsInput}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, interestsInput: event.target.value }))
                }
                placeholder="fitness, business, mental health, finance"
              />
              <p className="text-xs text-slate-500">
                Separate with commas — the engine uses these signals to tailor monetization angles
                and micro-niches.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                How many focused creation hours can you commit weekly?
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={2}
                  max={25}
                  value={formState.timePerWeek}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      timePerWeek: Number(event.target.value),
                    }))
                  }
                  className="w-full accent-sky-500"
                />
                <span className="w-12 text-right text-sm font-semibold text-slate-700">
                  {formState.timePerWeek}h
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Higher weekly hours unlock more execution-heavy founder niches; lower hours favor
                storytelling-led opportunities.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Monetization target</label>
              <select
                className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm text-slate-700 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                value={formState.monetizationGoal}
                onChange={(event) =>
                  setFormState((prev) => ({
                    ...prev,
                    monetizationGoal: event.target.value as MonetizationGoal,
                  }))
                }
              >
                <option value="$500/month">$500/month</option>
                <option value="$2000/month">$2000/month</option>
                <option value="$5000/month">$5000/month</option>
                <option value="maximum growth">Maximum growth</option>
              </select>
              <p className="text-xs text-slate-500">{goalCopy[formState.monetizationGoal]}</p>
            </div>

            <button
              type="submit"
              className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-sky-700 active:bg-sky-800"
            >
              Recalculate Opportunity Map
            </button>
          </form>

          <div className="flex flex-col gap-6">
            <SectionCard title="Top Recommendation" accent>
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-700">
                    {topPick.mainNiche}
                  </div>
                  <p className="text-base text-slate-700">{topPick.executiveSummary}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <Metric label="Competition" value={topPick.competitionLevel} tone="warning" />
                    <Metric
                      label="Avg CPM"
                      value={`$${topPick.averageCpmRange[0]} - $${topPick.averageCpmRange[1]}`}
                      tone="primary"
                    />
                    <Metric
                      label="Search Trend"
                      value={capitalize(topPick.searchVolumeTrend)}
                      tone="success"
                    />
                    <Metric
                      label="Audience Loyalty"
                      value={`${topPick.audienceLoyaltyScore}/10`}
                      tone="primary"
                    />
                    <Metric
                      label="Content Saturation"
                      value={`${topPick.contentSaturationScore}/10`}
                      tone="warning"
                    />
                    <Metric
                      label="Monetization Timeline"
                      value={`${topPick.monetizationTimelineMonths[0]}-${topPick.monetizationTimelineMonths[1]} months`}
                      tone="neutral"
                    />
                  </div>
                </div>
                <div className="space-y-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-4">
                  <h3 className="text-sm font-semibold text-sky-900">Activation Blueprint</h3>
                  <ul className="list-disc space-y-2 pl-5 text-xs text-sky-800">
                    <li>{topPick.productionFocus}</li>
                    <li>
                      Key themes: {topPick.recommendedContentThemes.slice(0, 2).join(" · ")} and
                      more.
                    </li>
                    <li>
                      Sponsor alignment: {topPick.brandPartnershipAngles.slice(0, 2).join(" · ")}.
                    </li>
                  </ul>
                  <div className="rounded-xl bg-white/90 p-3 text-xs text-sky-900">
                    Opportunity Score:{" "}
                    <span className="text-base font-semibold text-sky-700">
                      {Math.round(topPick.score)}
                    </span>{" "}
                    / 100
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Deep Dive: Niche Portfolio">
              <div className="space-y-6">
                {analyses.map((niche) => (
                  <div
                    key={niche.id}
                    className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition hover:border-sky-200 hover:shadow-lg"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{niche.mainNiche}</h3>
                        <p className="mt-1 text-sm text-slate-600">{niche.executiveSummary}</p>
                      </div>
                      <div className="rounded-full bg-slate-100 px-4 py-1 text-xs font-semibold uppercase text-slate-700">
                        Score {Math.round(niche.score)}
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3 text-xs text-slate-600 md:grid-cols-6">
                      <MiniStat label="Competition" value={niche.competitionLevel} />
                      <MiniStat
                        label="Avg CPM"
                        value={`$${niche.averageCpmRange[0]}-$${niche.averageCpmRange[1]}`}
                      />
                      <MiniStat label="Trend" value={capitalize(niche.searchVolumeTrend)} />
                      <MiniStat
                        label="Audience Loyalty"
                        value={`${niche.audienceLoyaltyScore}/10`}
                      />
                      <MiniStat
                        label="Saturation"
                        value={`${niche.contentSaturationScore}/10`}
                      />
                      <MiniStat
                        label="Monetization"
                        value={`${niche.monetizationTimelineMonths[0]}-${niche.monetizationTimelineMonths[1]} mo`}
                      />
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                          Content Themes
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {niche.recommendedContentThemes.map((theme) => (
                            <li key={theme} className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                              {theme}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                        <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                          Brand Partnerships
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {niche.brandPartnershipAngles.map((angle) => (
                            <li key={angle} className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
                              {angle}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 rounded-xl border border-slate-200/80 bg-white/80 p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Five Underserved Micro-Niches
                      </h4>
                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        {niche.microNiches.map((micro) => (
                          <div
                            key={`${niche.id}-${micro.title}`}
                            className="rounded-lg border border-slate-100 bg-slate-50/60 p-4"
                          >
                            <h5 className="text-sm font-semibold text-slate-800">{micro.title}</h5>
                            <p className="mt-2 text-xs text-slate-600">{micro.underservedAngle}</p>
                            <p className="mt-3 text-xs font-medium text-slate-700">
                              Flagship Content:{" "}
                              <span className="font-normal text-slate-600">
                                {micro.flagshipContent}
                              </span>
                            </p>
                            <p className="mt-2 text-[0.7rem] text-slate-500">
                              Proof Point: {micro.proofPoint}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </main>
      </div>
    </div>
  );
}

const Metric = ({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "primary" | "success" | "warning" | "neutral";
}) => {
  const toneMap: Record<typeof tone, string> = {
    primary: "bg-sky-50 text-sky-700",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
    neutral: "bg-slate-100 text-slate-700",
  };
  return (
    <div className={`rounded-xl p-3 text-xs ${toneMap[tone]}`}>
      <p className="uppercase tracking-widest">{label}</p>
      <p className="mt-2 text-sm font-semibold">{value}</p>
    </div>
  );
};

const MiniStat = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg bg-slate-100/70 p-3">
    <p className="text-[0.65rem] uppercase tracking-widest text-slate-500">{label}</p>
    <p className="mt-1 text-sm font-semibold text-slate-700">{value}</p>
  </div>
);

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
