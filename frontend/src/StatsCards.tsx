import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Job, JobStatus } from "./types";

interface StatsCardsProps {
  jobs: Job[];
  statusFilter: string;
  onSelectStatus: (status: string) => void;
}

const STATUS_ROWS: Array<{
  id: "All" | JobStatus;
  label: string;
  dotClass: string;
}> = [
  { id: "All", label: "Semua", dotClass: "status-dot--ink" },
  { id: "New", label: "New", dotClass: "status-dot--coral" },
  { id: "Saved", label: "Saved", dotClass: "status-dot--sun" },
  { id: "Applied", label: "Applied", dotClass: "status-dot--pond" },
  { id: "Interview", label: "Interview", dotClass: "status-dot--land" },
  { id: "Rejected", label: "Rejected", dotClass: "status-dot--lilac" },
];

const PORTAL_LIST = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "jobstreet", label: "Jobstreet" },
  { key: "glints", label: "Glints" },
  { key: "kalibrr", label: "Kalibrr" },
  { key: "dealls", label: "Dealls" },
  { key: "tech in asia", label: "Tech in Asia" },
  { key: "indeed", label: "Indeed" },
];

export const StatsCards: React.FC<StatsCardsProps> = ({
  jobs,
  statusFilter,
  onSelectStatus,
}) => {
  const [showPortals, setShowPortals] = useState(false);

  const countFor = (id: "All" | JobStatus): number => {
    if (id === "All") return jobs.length;
    return jobs.filter((j) => j.status === id).length;
  };

  return (
    <section className="rail-stats" aria-label="Ringkasan status dan portal">
      <div className="rail-stats__list" role="group" aria-label="Saring cepat menurut status">
        {STATUS_ROWS.map((row) => {
          const isActive = statusFilter === row.id;
          const count = countFor(row.id);
          return (
            <button
              key={row.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectStatus(row.id)}
              className={`rail-stat-btn ${isActive ? "is-selected" : ""}`}
            >
              <span className="rail-stat-btn__left">
                <span className={`status-dot ${row.dotClass}`} aria-hidden="true" />
                <span>{row.label}</span>
              </span>
              <span className="rail-stat-btn__count num">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Optional Compact Portal Breakdown Disclosure */}
      <div className="rail-portals">
        <button
          type="button"
          aria-expanded={showPortals}
          onClick={() => setShowPortals((prev) => !prev)}
          className="rail-portals__toggle"
        >
          <span>Sebaran 7 portal</span>
          <ChevronDown
            size={15}
            className={`param-box__chevron ${showPortals ? "is-open" : ""}`}
            aria-hidden="true"
          />
        </button>

        {showPortals && (
          <dl className="rail-portals__dl">
            {PORTAL_LIST.map((p) => {
              const count = jobs.filter(
                (j) => j.platform.toLowerCase() === p.key
              ).length;
              return (
                <div key={p.key} className="rail-portals__item">
                  <dt>{p.label}</dt>
                  <dd className="num">{count}</dd>
                </div>
              );
            })}
          </dl>
        )}
      </div>
    </section>
  );
};
