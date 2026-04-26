"use client";

import { useState } from "react";
import { TrendingDown, Users, Puzzle, LucideIcon } from "lucide-react";

// TypeScript type — defines the exact shape of each problem object below.
// If you add a new field here, TypeScript will remind you to add it in every object too.
type Problem = {
  number: string;
  icon: LucideIcon;  // LucideIcon is the type for any icon imported from lucide-react
  pattern: string;
  consequence: string;
  cost: string;
  costStat: string;
};

// Content lives in a plain array outside the component so it never gets
// re-created on re-renders — only the UI state changes, not this data.
const problems: Problem[] = [
  {
    number: "01",
    icon: TrendingDown,
    pattern: "Silent Burn",
    consequence: "Runway moves before the CEO does.",
    cost: "Traditional diligence covers 27% of failure-predictive signals. The other 73% go untracked until it is already critical.",
    costStat: "Avg gap: 47 days between signal and CEO awareness",
  },
  {
    number: "02",
    icon: Users,
    pattern: "The Exit You Missed",
    consequence: "Resignation patterns appear weeks before a letter is written.",
    cost: "65% of startups that fail cite poor culture as a factor. Cultural risk never appears in a diligence doc.",
    costStat: "Key talent loss is the most cited CEO blind spot in post-mortems",
  },
  {
    number: "03",
    icon: Puzzle,
    pattern: "Spend Without Signal",
    consequence: "Two teams moving in opposite directions at full budget.",
    cost: "GTM frozen in Notion. Eng headcount in Jira still running. No system flags the gap.",
    costStat: "$52k/month misalignment. Untracked.",
  },
];

type ProblemRowProps = {
  problem: Problem;
  isActive: boolean;
  onToggle: () => void;  // callback fired when the user clicks to expand/collapse
};

const ProblemRow = ({ problem, isActive, onToggle }: ProblemRowProps) => {
  // Lucide icons are React components, but they're stored as a value in the data array.
  // Capitalising the variable (Icon) tells React to treat it as a component, not a tag.
  const Icon = problem.icon;
  return (
    // The "active" class is toggled by CSS to reveal the expanded content.
    <div
      className={`sl-problem-row${isActive ? " active" : ""}`}
      onClick={onToggle}
    >
      <div className="sl-problem-row-left">
        <div className="sl-problem-num">{problem.number}</div>
        <Icon className="sl-problem-icon" strokeWidth={2} />
      </div>

      <div className="sl-problem-row-right">
        <div className="sl-problem-pattern">{problem.pattern}</div>
        <div className="sl-problem-consequence">{problem.consequence}</div>

        <div className="sl-problem-expand">
          <div className="sl-problem-cost">{problem.cost}</div>
          <div className="sl-problem-stat">{problem.costStat}</div>
        </div>
      </div>

      <div className="sl-problem-indicator">
        {isActive ? "Close" : "Expand"}
      </div>
    </div>
  );
};

const ProblemSection = () => {
  // null means nothing is expanded; a number means that row index is open.
  // Only one row can be expanded at a time (accordion pattern).
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Clicking an already-open row closes it (sets null); clicking a closed row opens it.
  const toggle = (i: number) => setActiveIndex(activeIndex === i ? null : i);

  return (
    <section className="sl-problem-section">

      <div className="sl-problem-header">
        <span className="sl-problem-label">The Problem</span>
        <div className="sl-problem-rule" />
      </div>

      <div className="sl-problem-rows">
        {problems.map((p, i) => (
          <ProblemRow
            key={p.number}
            problem={p}
            isActive={activeIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>

      <div className="sl-problem-bottom">
        <span className="sl-problem-bottom-stat">
          <span>73%</span> of failure signals go undetected by traditional diligence
        </span>
      </div>

    </section>
  );
};

export default ProblemSection;
