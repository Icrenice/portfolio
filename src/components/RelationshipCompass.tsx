"use client";

import React, { useState } from "react";
import {
  Shield,
  Users,
  Compass,
  Eye,
  Heart,
  Anchor,
  HelpCircle,
} from "lucide-react";

type MapTier = "A" | "B" | "C" | "D" | "E";
type DiscernmentConcept = "significance" | "access" | "alignment" | "trust";
interface BlueprintItem {
  id: string;
  title: string;
  desc: string;
  notes?: string;
}

export default function RelationshipCompass() {
  const [activeTier, setActiveTier] = useState<MapTier>("A");
  const [activeConcept, setActiveConcept] =
    useState<DiscernmentConcept>("significance");
  const [trustVal, setTrustVal] = useState<number>(50);
  const [alignmentVal, setAlignmentVal] = useState<number>(50);

  const calculatedAccess = Math.min(trustVal, alignmentVal);
  const tiers: Record<
    MapTier,
    {
      title: string;
      subtitle: string;
      icon: React.ReactNode;
      items: BlueprintItem[];
    }
  > = {
    A: {
      title: "Foundation & Family",
      subtitle: "The absolute anchors of direction and covenant alignment",
      icon: <Anchor className="w-5 h-5 text-indigo-400" />,
      items: [
        {
          id: "A-1",
          title: "Jehovah God",
          desc: "The ultimate Source, Origin, and foundation. Determines direction and values.",
          notes: "Not a social-access category.",
        },
        {
          id: "A-2-1",
          title: "Wife",
          desc: "Chosen life partner and a covenant under A-1. Co-builder of the household.",
        },
        {
          id: "A-2-2",
          title: "Children",
          desc: "Direct children while they are part of the immediate household.",
        },
        {
          id: "A-3-1",
          title: "Family of Origin",
          desc: "Mother, stepfather, biological father, siblings.",
          notes: "Assignment: Honor them and be a peaceable presence.",
        },
      ],
    },
    B: {
      title: "Chosen Personal Relationships",
      subtitle: "Alliances earned through mutual alignment over time",
      icon: <Heart className="w-5 h-5 text-rose-400" />,
      items: [
        {
          id: "B-1",
          title: "Deeply Significant Chosen People",
          desc: "Lifelong, close friends who have earned deep trust, becoming like family by choice.",
        },
        {
          id: "B-2",
          title: "Active Relationships With Potential",
          desc: "Developing friendships, mentors, or potential romantic partners.",
        },
        {
          id: "B-3",
          title: "Enduring / Non-Tangible",
          desc: "People who still matter deeply but have low current access due to circumstances.",
        },
        {
          id: "B-4",
          title: "Legacy Connections",
          desc: "People who have died but whose influence remains profoundly important.",
        },
      ],
    },
    C: {
      title: "Active Social World",
      subtitle: "Functional environments where connection has opportunity",
      icon: <Users className="w-5 h-5 text-sky-400" />,
      items: [
        {
          id: "C-1",
          title: "Friends",
          desc: "Warmth, loyalty, and shared experiences, without Level B access.",
        },
        {
          id: "C-2",
          title: "Developing Social Connections",
          desc: "Colleagues, congregation members, neighbors, or classmates.",
        },
        {
          id: "C-3",
          title: "Acquaintances",
          desc: "People recognized and known, but with minimal personal depth.",
        },
      ],
    },
    D: {
      title: "People More Broadly",
      subtitle: "Universal interaction spaces governed by basic dignity",
      icon: <Compass className="w-5 h-5 text-emerald-400" />,
      items: [
        {
          id: "D-1",
          title: "Familiar Strangers",
          desc: "People encountered occasionally in passing but not truly known.",
        },
        {
          id: "D-2",
          title: "Strangers",
          desc: "People with no current relationship. Deserve standard human dignity, but zero automatic access.",
        },
        {
          id: "D-3",
          title: "Intentional Distance",
          desc: "Individuals whose behavior makes closeness unsafe.",
          notes: "Receive zero personal access.",
        },
      ],
    },
    E: {
      title: "External Structures",
      subtitle:
        "Environments navigated under the ultimate authority of the Source",
      icon: <Shield className="w-5 h-5 text-amber-400" />,
      items: [
        {
          id: "E-1",
          title: "Faith-Related Environment",
          desc: "Congregation structures and spiritual routines supporting alignment.",
        },
        {
          id: "E-2",
          title: "Career & Education",
          desc: "Employment, skills, and qualifications. Space to work with absolute excellence.",
        },
        {
          id: "E-3",
          title: "Financial Systems",
          desc: "Income, savings, and investments.",
          notes: "Money is a tool for stability, never a source of identity.",
        },
        {
          id: "E-5",
          title: "Institutions & Systems",
          desc: "Bureaucracies, healthcare, and governments that must be cleanly navigated.",
        },
      ],
    },
  };

  const concepts = {
    significance: {
      title: "Significance",
      rule: "Tells me how much you matter emotionally and historically.",
    },
    access: {
      title: "Access",
      rule: "Tells me how much of my life you currently enter (time, vulnerability, energy).",
    },
    alignment: {
      title: "Alignment",
      rule: "Tells me whether closeness is sustainable based on compatibility in faith and direction.",
    },
    trust: {
      title: "Trust",
      rule: "Tells me how safely I can rely on you based on actual evidence of character over time.",
    },
  };
  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-8 bg-zinc-950 text-zinc-100 min-h-screen font-sans">
      <header className="mb-12 border-b border-zinc-800 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
          The Relationship Compass
        </h1>
        <p className="text-sm text-zinc-400 mt-2 max-w-2xl">
          An internal mapping system built on data stewardship principles to
          organize interpersonal boundaries under the Source.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Radar Map Column */}
        <div className="lg:col-span-1 bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800/80 flex flex-col items-center justify-center">
          <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-500 mb-6 self-start flex items-center gap-2">
            <Compass className="w-4 h-4" /> System Map Navigator
          </h3>
          <div className="relative w-64 h-64 flex items-center justify-center rounded-full border border-zinc-800/50 bg-zinc-950 mb-6">
            {(["E", "D", "C", "B", "A"] as MapTier[]).map((tier, idx) => {
              const sizes = [
                "w-64 h-64",
                "w-52 h-52",
                "w-40 h-40",
                "w-28 h-28",
                "w-16 h-16",
              ];
              return (
                <button
                  key={tier}
                  onClick={() => setActiveTier(tier)}
                  className={`absolute ${sizes[idx]} rounded-full border transition-all duration-300 flex items-center justify-center font-bold text-xs hover:bg-zinc-800/40 ${
                    activeTier === tier
                      ? "bg-zinc-800 border-zinc-400 ring-2 ring-zinc-500/30 scale-105 z-10"
                      : "border-zinc-800"
                  }`}
                >
                  <span
                    className={`absolute top-1 font-mono ${activeTier === tier ? "text-zinc-100" : "text-zinc-600"}`}
                  >
                    {tier}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="w-full flex flex-col gap-2">
            {(Object.keys(tiers) as MapTier[]).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTier(key)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all duration-200 flex items-center justify-between ${
                  activeTier === key
                    ? "bg-zinc-900 border-zinc-700 text-zinc-100 shadow-md"
                    : "bg-transparent border-transparent text-zinc-400 hover:bg-zinc-900/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  {tiers[key].icon}
                  <span className="font-medium font-mono">
                    {key} — {tiers[key].title}
                  </span>
                </div>
                <span className="text-xs font-mono text-zinc-600">
                  {tiers[key].items.length} units
                </span>
              </button>
            ))}
          </div>
        </div>
        {/* Dynamic Content Columns */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-zinc-900/30 border border-zinc-800 p-6 rounded-2xl min-h-[380px]">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-4">
              <div>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 mr-2">
                  Tier {activeTier}
                </span>
                <h2 className="text-xl font-bold text-zinc-100 inline">
                  {tiers[activeTier].title}
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  {tiers[activeTier].subtitle}
                </p>
              </div>
              {tiers[activeTier].icon}
            </div>
            <div className="flex flex-col gap-3">
              {tiers[activeTier].items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-zinc-950/60 rounded-xl border border-zinc-900"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                      {item.id}
                    </span>
                    <div className="flex-1 ml-2">
                      <h4 className="text-sm font-semibold text-zinc-200">
                        {item.title}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                      {item.notes && (
                        <p className="text-[11px] font-mono text-zinc-500 mt-1.5 bg-zinc-900/30 p-1 px-2 rounded border border-zinc-900 inline-block">
                          ⚡ Rule: {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-800 p-6 rounded-2xl">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-500 mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4" /> The Four Concepts of Discernment
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {(Object.keys(concepts) as DiscernmentConcept[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveConcept(key)}
                  className={`p-3 text-xs font-semibold rounded-xl border text-center transition-all ${activeConcept === key ? "bg-zinc-900 border-zinc-700 text-zinc-100 font-bold" : "bg-transparent border-transparent text-zinc-500"}`}
                >
                  {concepts[key].title}
                </button>
              ))}
            </div>
            <div className="p-4 bg-zinc-950/60 rounded-xl border border-zinc-900 mb-6">
              <p className="text-xs font-mono text-zinc-400">
                <span className="font-bold text-zinc-200 uppercase">
                  {concepts[activeConcept].title}:
                </span>{" "}
                {concepts[activeConcept].rule}
              </p>
            </div>
            <div className="border-t border-zinc-800/60 pt-4">
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest block mb-4">
                Functional Dependency Balancing Simulator
              </span>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1 text-zinc-400">
                    <span>Proven Trust Index (Character Over Time)</span>
                    <span className="text-rose-400">{trustVal}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={trustVal}
                    onChange={(e) => setTrustVal(Number(e.target.value))}
                    className="w-full accent-rose-500 bg-zinc-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1 text-zinc-400">
                    <span>Baseline Alignment Index (Shared Values)</span>
                    <span className="text-emerald-400">{alignmentVal}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={alignmentVal}
                    onChange={(e) => setAlignmentVal(Number(e.target.value))}
                    className="w-full accent-emerald-500 bg-zinc-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mt-4 p-3 bg-zinc-900/80 rounded-xl border border-zinc-800 flex justify-between items-center">
                  <span className="text-xs font-mono text-zinc-400">
                    Resulting Sustainable Access Boundary:
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800">
                      <div
                        className="bg-sky-500 h-full"
                        style={{ width: `${calculatedAccess}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-mono font-bold text-sky-400">
                      {calculatedAccess}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-12 bg-zinc-900/20 border border-zinc-800/80 rounded-2xl p-6 md:p-8">
        <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-400 mb-4 flex items-center gap-2 border-b border-zinc-800 pb-2">
          <HelpCircle className="w-4 h-4 text-zinc-500" /> Part 3 — The True
          Application
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-zinc-400 leading-relaxed font-mono">
          <div className="p-4 bg-zinc-950/40 rounded-xl border border-zinc-900/60">
            <span className="text-zinc-200 font-bold block mb-1">
              The Childlike Realization
            </span>
            I am neither the ultimate provider nor the ultimate protector. I
            step down from adult pride and the desire to control. I will
            approach my home and my work as a child trusts their parent.
          </div>
          <div className="p-4 bg-zinc-950/40 rounded-xl border border-zinc-900/60">
            <span className="text-zinc-200 font-bold block mb-1">
              Shrewd & Innocent
            </span>
            I will work with absolute excellence within the engineering and
            financial systems to secure my tools. I will give the system its
            labor, but I will never give it my heart, integrity, or ultimate
            trust.
          </div>
          <div className="p-4 bg-zinc-950/40 rounded-xl border border-zinc-900/60">
            <span className="text-zinc-200 font-bold block mb-1">
              No Secret Matrices
            </span>
            I don't need to mathematically restrict people. I will look at this
            map to see my boundaries, maintain my quiet alignment loops to
            protect my connection to the Source, and prioritize peace.
          </div>
        </div>
        <div className="text-center mt-6 text-[10px] text-zinc-600 font-mono tracking-wider">
          HE WILL CAUSE IT TO BECOME.
        </div>
      </footer>
    </div>
  );
}
