import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Loader2,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { PortalRunState } from "./types";

interface ScraperControlsProps {
  selectedRoles: string[];
  onToggleRole: (role: string) => void;
  customQueries: string[];
  onAddCustomQuery: (query: string) => void;
  onRemoveCustomQuery: (query: string) => void;
  selectedLocations: string[];
  onToggleLocation: (loc: string) => void;
  onAddCustomLocation: (loc: string) => void;
  selectedPortals: string[];
  onTogglePortal: (portal: string) => void;
  days: number;
  onChangeDays: (days: number) => void;
  entryOnly: boolean;
  onChangeEntryOnly: (entryOnly: boolean) => void;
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
  { id: "Remote", label: "Remote" },
  { id: "Semua", label: "Semua Indonesia" },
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

const DAY_OPTIONS = [3, 7, 14, 30];

function getPortalDotClass(active: boolean, runState?: PortalRunState): string {
  if (runState === "scraping") return "status-dot--coral";
  if (runState === "done") return "status-dot--land";
  if (runState === "failed") return "status-dot--ink";
  return active ? "status-dot--pond" : "status-dot--muted";
}

export const ScraperControls: React.FC<ScraperControlsProps> = ({
  selectedRoles,
  onToggleRole,
  customQueries,
  onAddCustomQuery,
  onRemoveCustomQuery,
  selectedLocations,
  onToggleLocation,
  onAddCustomLocation,
  selectedPortals,
  onTogglePortal,
  days,
  onChangeDays,
  entryOnly,
  onChangeEntryOnly,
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
  const [queryDraft, setQueryDraft] = useState("");
  const [locationDraft, setLocationDraft] = useState("");
  const showParams = isExpanded || isRunning;

  const totalQueryCount = selectedRoles.length + customQueries.length;
  const customLocations = selectedLocations.filter(
    (loc) => !LOCATION_OPTIONS.some((opt) => opt.id.toLowerCase() === loc.toLowerCase())
  );

  const submitQueryDraft = () => {
    if (!queryDraft.trim()) return;
    onAddCustomQuery(queryDraft);
    setQueryDraft("");
  };

  const submitLocationDraft = () => {
    if (!locationDraft.trim()) return;
    onAddCustomLocation(locationDraft);
    setLocationDraft("");
  };

  return (
    <section className="rail-controls" aria-label="Aksi dan parameter scraper">
      {/* Primary & Secondary Action Capsules */}
      <div className="rail-actions">
        <button
          type="button"
          disabled={
            isRunning ||
            totalQueryCount === 0 ||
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
              {totalQueryCount} Kata kunci
            </span>
            <span className="summary-pill summary-pill--sun">
              {selectedLocations.length} Wilayah
            </span>
            <span className="summary-pill summary-pill--pond">
              {selectedPortals.length} Portal · {days}h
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
              {/* Custom Job Query Input */}
              <div className="param-group">
                <label htmlFor="custom-query-input" className="param-group__legend">
                  Cari loker bebas ({customQueries.length} kustom)
                </label>
                <div className="param-input-row">
                  <input
                    id="custom-query-input"
                    type="text"
                    disabled={!showParams || isRunning}
                    tabIndex={showParams ? 0 : -1}
                    value={queryDraft}
                    onChange={(e) => setQueryDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        submitQueryDraft();
                      }
                    }}
                    placeholder="Mis. Data Analyst, DevOps…"
                    className="param-input"
                  />
                  <button
                    type="button"
                    disabled={!showParams || isRunning || !queryDraft.trim()}
                    tabIndex={showParams ? 0 : -1}
                    onClick={submitQueryDraft}
                    aria-label="Tambah kata kunci pencarian"
                    className="param-add-btn"
                  >
                    <Plus size={14} aria-hidden="true" />
                  </button>
                </div>

                {customQueries.length > 0 && (
                  <div className="param-pills param-pills--custom">
                    {customQueries.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={!showParams || isRunning}
                        tabIndex={showParams ? 0 : -1}
                        onClick={() => onRemoveCustomQuery(q)}
                        aria-label={`Hapus kata kunci ${q}`}
                        className="param-chip is-active-land"
                      >
                        <span>{q}</span>
                        <X size={12} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Preset Role Quick Picks */}
              <fieldset className="param-group" disabled={!showParams || isRunning}>
                <legend className="param-group__legend">
                  Preset cepat ({selectedRoles.length}/5)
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

              {/* Target Locations + Custom City */}
              <fieldset className="param-group" disabled={!showParams || isRunning}>
                <legend className="param-group__legend">
                  Wilayah pantau ({selectedLocations.length})
                </legend>
                <div className="param-pills">
                  {LOCATION_OPTIONS.map((loc) => {
                    const active = selectedLocations.some(
                      (s) => s.toLowerCase() === loc.id.toLowerCase()
                    );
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
                  {customLocations.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      tabIndex={showParams ? 0 : -1}
                      aria-pressed={true}
                      onClick={() => onToggleLocation(loc)}
                      aria-label={`Hapus lokasi ${loc}`}
                      className="param-chip is-active-sun"
                    >
                      <span>{loc}</span>
                      <X size={12} aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <div className="param-input-row param-input-row--spaced">
                  <input
                    id="custom-location-input"
                    type="text"
                    aria-label="Tambah kota lain"
                    tabIndex={showParams ? 0 : -1}
                    value={locationDraft}
                    onChange={(e) => setLocationDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        submitLocationDraft();
                      }
                    }}
                    placeholder="Kota lain: Surabaya, Yogya…"
                    className="param-input"
                  />
                  <button
                    type="button"
                    disabled={!showParams || isRunning || !locationDraft.trim()}
                    tabIndex={showParams ? 0 : -1}
                    onClick={submitLocationDraft}
                    aria-label="Tambah kota"
                    className="param-add-btn"
                  >
                    <Plus size={14} aria-hidden="true" />
                  </button>
                </div>
              </fieldset>

              {/* Experience & Age Window */}
              <fieldset className="param-group" disabled={!showParams || isRunning}>
                <legend className="param-group__legend">
                  Level &amp; batas hari
                </legend>
                <div className="param-pills">
                  <button
                    type="button"
                    tabIndex={showParams ? 0 : -1}
                    aria-pressed={!entryOnly}
                    onClick={() => onChangeEntryOnly(false)}
                    className={`param-chip ${!entryOnly ? "is-active-land" : ""}`}
                  >
                    Semua Level
                  </button>
                  <button
                    type="button"
                    tabIndex={showParams ? 0 : -1}
                    aria-pressed={entryOnly}
                    onClick={() => onChangeEntryOnly(true)}
                    className={`param-chip ${entryOnly ? "is-active-land" : ""}`}
                  >
                    Entry / Junior
                  </button>
                  {DAY_OPTIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      tabIndex={showParams ? 0 : -1}
                      aria-pressed={days === d}
                      onClick={() => onChangeDays(d)}
                      className={`param-chip num ${days === d ? "is-active-sun" : ""}`}
                    >
                      {d}h
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Source Portals */}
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
