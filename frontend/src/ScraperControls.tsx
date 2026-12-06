import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Loader2,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";
import { PortalRunState } from "./types";

interface ScraperControlsProps {
  selectedRoles: string[];
  onToggleRole: (role: string) => void;
  selectedLocations: string[];
  onToggleLocation: (loc: string) => void;
  selectedPortals: string[];
  onTogglePortal: (portal: string) => void;
  portalStatus: Record<string, PortalRunState>;
  isRunning: boolean;
  elapsedSeconds: number;
  currentStep: string;
  lastTelemetryText: string;
  onRunScraper: () => void;
  onRefreshSheets: () => void;
  isRefreshing: boolean;
}

export const ROLE_OPTIONS = [
  { id: "system_analyst", label: "System Analyst" },
  { id: "iot_engineer", label: "IoT Engineer" },
  { id: "it_support", label: "IT Support" },
  { id: "product_support", label: "Product Support" },
  { id: "technical_writer", label: "Technical Writer" },
];

export const LOCATION_OPTIONS = [
  { id: "Bandung", label: "Bandung" },
  { id: "Jakarta", label: "Jakarta Raya" },
];

export const PORTAL_OPTIONS = [
  { id: "linkedin", label: "LinkedIn" },
  { id: "jobstreet", label: "Jobstreet" },
  { id: "glints", label: "Glints" },
  { id: "kalibrr", label: "Kalibrr" },
  { id: "dealls", label: "Dealls" },
  { id: "techinasia", label: "Tech in Asia" },
  { id: "indeed", label: "Indeed" },
];

function getPortalDotClass(active: boolean, runState?: PortalRunState): string {
  if (runState === "scraping") return "status-dot--coral";
  if (runState === "done") return "status-dot--land";
  if (runState === "failed") return "status-dot--ink";
  return active ? "status-dot--pond" : "status-dot--muted";
}

export const ScraperControls: React.FC<ScraperControlsProps> = ({
  selectedRoles,
  onToggleRole,
  selectedLocations,
  onToggleLocation,
  selectedPortals,
  onTogglePortal,
  portalStatus,
  isRunning,
  elapsedSeconds,
  currentStep,
  lastTelemetryText,
  onRunScraper,
  onRefreshSheets,
  isRefreshing,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const showParams = isExpanded || isRunning;

  return (
    <section className="rail-controls" aria-label="Aksi dan parameter scraper">
      {/* Primary & Secondary Action Capsules */}
      <div className="rail-actions">
        <button
          type="button"
          disabled={
            isRunning ||
            selectedRoles.length === 0 ||
            selectedLocations.length === 0 ||
            selectedPortals.length === 0
          }
          onClick={onRunScraper}
          className="btn-capsule btn-capsule--primary"
        >
          <span className="btn-capsule__label">
            {isRunning
              ? `Menarik data (${elapsedSeconds}d)`
              : "Tarik Lowongan"}
          </span>
          <span className="btn-capsule__chip" aria-hidden="true">
            {isRunning ? (
              <Loader2 size={15} className="spin-icon" />
            ) : (
              <ArrowRight size={15} />
            )}
          </span>
        </button>

        <button
          type="button"
          disabled={isRunning || isRefreshing}
          onClick={onRefreshSheets}
          className="btn-capsule btn-capsule--secondary"
        >
          <RefreshCw
            size={15}
            className={isRefreshing ? "spin-icon" : undefined}
            aria-hidden="true"
          />
          <span>
            {isRefreshing ? "Menyinkronkan…" : "Sinkronkan Sheets"}
          </span>
        </button>
      </div>

      {/* Collapsible Parameter Scraper Accordion */}
      <div className="param-box">
        <button
          type="button"
          aria-expanded={showParams}
          aria-controls="scraper-param-panel"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="param-box__trigger"
        >
          <span className="param-box__title">
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span>Parameter Scraper</span>
          </span>
          <ChevronDown
            size={16}
            className={`param-box__chevron ${showParams ? "is-open" : ""}`}
            aria-hidden="true"
          />
        </button>

        {/* Compact Summary Pills when Collapsed */}
        {!showParams && (
          <div className="param-summary" aria-label="Ringkasan parameter aktif">
            <span className="summary-pill summary-pill--lilac">
              {selectedRoles.length} Role
            </span>
            <span className="summary-pill summary-pill--sun">
              {selectedLocations.length} Wilayah
            </span>
            <span className="summary-pill summary-pill--pond">
              {selectedPortals.length} Portal
            </span>
          </div>
        )}

        {/* Expanded Interactive Parameter Controls */}
        <div
          id="scraper-param-panel"
          className={`param-collapse ${showParams ? "is-open" : ""}`}
          aria-hidden={!showParams}
        >
          <div className="param-collapse__inner">
            <div className="param-box__body">
              <fieldset className="param-group" disabled={!showParams || isRunning}>
                <legend className="param-group__legend">
                  Role target ({selectedRoles.length}/5)
                </legend>
                <div className="param-pills">
                  {ROLE_OPTIONS.map((role) => {
                    const active = selectedRoles.includes(role.id);
                    return (
                      <button
                        key={role.id}
                        type="button"
                        tabIndex={showParams ? 0 : -1}
                        aria-pressed={active}
                        onClick={() => onToggleRole(role.id)}
                        className={`param-chip ${active ? "is-active-lilac" : ""}`}
                      >
                        {role.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="param-group" disabled={!showParams || isRunning}>
                <legend className="param-group__legend">
                  Wilayah pantau ({selectedLocations.length}/2)
                </legend>
                <div className="param-pills">
                  {LOCATION_OPTIONS.map((loc) => {
                    const active = selectedLocations.includes(loc.id);
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        tabIndex={showParams ? 0 : -1}
                        aria-pressed={active}
                        onClick={() => onToggleLocation(loc.id)}
                        className={`param-chip ${active ? "is-active-sun" : ""}`}
                      >
                        {loc.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="param-group" disabled={!showParams || isRunning}>
                <legend className="param-group__legend">
                  Portal paralel ({selectedPortals.length}/7)
                </legend>
                <div className="param-pills">
                  {PORTAL_OPTIONS.map((portal) => {
                    const active = selectedPortals.includes(portal.id);
                    const st = portalStatus[portal.id];
                    return (
                      <button
                        key={portal.id}
                        type="button"
                        tabIndex={showParams ? 0 : -1}
                        aria-pressed={active}
                        onClick={() => onTogglePortal(portal.id)}
                        className={`param-chip ${active ? "is-active-pond" : ""}`}
                        title={st ? `${portal.label}: ${st}` : portal.label}
                      >
                        <span
                          className={`status-dot ${getPortalDotClass(active, st)}`}
                          aria-hidden="true"
                        />
                        <span>{portal.label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>
        </div>
      </div>

      {/* Concise Live Status Note */}
      <p className="rail-telemetry" role="status" aria-live="polite">
        {isRunning
          ? currentStep || "Menjalankan scraper paralel pada 7 portal…"
          : lastTelemetryText}
      </p>
    </section>
  );
};
