import React, { useEffect, useRef, useState } from "react";
import {
  fetchJobs,
  fetchScrapeStatus,
  triggerScrape,
  updateJobStatus,
} from "./api";
import { Job, JobStatus, PortalRunState } from "./types";
import { StatsCards } from "./StatsCards";
import { ScraperControls } from "./ScraperControls";
import { JobTable } from "./JobTable";

export const App: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [source, setSource] = useState<"sheets" | "cache">("cache");
  const [sheetsConfigured, setSheetsConfigured] = useState<boolean>(false);
  const [isLoadingJobs, setIsLoadingJobs] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [statusError, setStatusError] = useState<string | null>(null);

  const [selectedRoles, setSelectedRoles] = useState<string[]>([
    "system_analyst",
    "iot_engineer",
    "it_support",
    "product_support",
    "technical_writer",
  ]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([
    "Bandung",
    "Jakarta",
  ]);
  const [selectedPortals, setSelectedPortals] = useState<string[]>([
    "linkedin",
    "jobstreet",
    "glints",
    "kalibrr",
    "dealls",
    "techinasia",
    "indeed",
  ]);

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<string>("Siap");
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [portalStatus, setPortalStatus] = useState<
    Record<string, PortalRunState>
  >({});
  const [lastTelemetryText, setLastTelemetryText] = useState<string>(
    "Siap memindai lowongan terbaru dari 7 portal."
  );

  const pollIntervalRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);

  const loadData = async (refreshSheets = false) => {
    if (refreshSheets) {
      setIsRefreshing(true);
    } else {
      setIsLoadingJobs(true);
    }
    try {
      const data = await fetchJobs(refreshSheets);
      setJobs(data.jobs);
      setSource(data.source);
      setSheetsConfigured(data.sheets_configured);
      const latestStamp = data.jobs[0]?.timestamp_scraped;
      if (refreshSheets) {
        setLastTelemetryText(
          `Sinkronisasi selesai: ${data.count} lowongan dimuat dari ${
            data.source === "sheets" ? "Google Sheets" : "cache lokal"
          }.`
        );
      } else if (latestStamp) {
        setLastTelemetryText(
          `Pembaruan terakhir ${latestStamp} WIB (${data.count} lowongan aktif).`
        );
      } else {
        setLastTelemetryText(
          "Belum ada data lowongan. Tekan Tarik Lowongan untuk memulai."
        );
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Periksa koneksi server API pada port 8000.";
      setLastTelemetryText(`Gagal memuat daftar lowongan: ${msg}`);
    } finally {
      setIsLoadingJobs(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, []);

  const handleToggle = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    if (list.includes(item)) {
      if (list.length > 1) {
        setList(list.filter((x) => x !== item));
      }
    } else {
      setList([...list, item]);
    }
  };

  const startPolling = () => {
    setIsRunning(true);
    setElapsedSeconds(0);

    timerIntervalRef.current = window.setInterval(() => {
      setElapsedSeconds((sec) => sec + 1);
    }, 1000);

    pollIntervalRef.current = window.setInterval(async () => {
      try {
        const st = await fetchScrapeStatus();
        setCurrentStep(st.current_step);
        if (st.portal_status) {
          setPortalStatus(st.portal_status);
        }
        if (!st.is_running) {
          if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
          if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
          setIsRunning(false);

          const newCount = st.last_result?.new_jobs_count ?? 0;
          const totalScraped = st.last_result?.total_scraped ?? 0;
          const finishedAt = st.finished_at
            ? `${st.finished_at} WIB`
            : "baru saja";
          setLastTelemetryText(
            `Penarikan selesai (${finishedAt}): ${newCount} lowongan baru dari ${totalScraped} hasil pindaian.`
          );
          await loadData(false);
        }
      } catch {
        // Polling continues until backend responds
      }
    }, 1500);
  };

  const handleRunScraper = async () => {
    if (isRunning) return;
    try {
      const initialMap: Record<string, PortalRunState> = {};
      for (const p of selectedPortals) {
        initialMap[p] = "pending";
      }
      setPortalStatus(initialMap);
      await triggerScrape({
        roles: selectedRoles,
        locations: selectedLocations,
        portals: selectedPortals,
        days: 14,
      });
      startPolling();
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Periksa koneksi backend FastAPI.";
      setLastTelemetryText(`Gagal memulai penarikan: ${msg}`);
    }
  };

  const handleStatusChange = async (url: string, newStatus: JobStatus) => {
    setStatusError(null);
    const targetJob = jobs.find((j) => j.url === url);
    try {
      const res = await updateJobStatus(url, newStatus);
      setJobs((prev) =>
        prev.map((j) => (j.url === url ? { ...j, status: res.job.status } : j))
      );
      setLastTelemetryText(
        `Status “${res.job.title}” (${res.job.company}) diperbarui ke ${newStatus}.`
      );
    } catch (err: unknown) {
      const detail =
        err instanceof Error && err.message
          ? err.message
          : "Periksa koneksi backend API pada port 8000.";
      const jobLabel = targetJob ? `“${targetJob.title}”` : "lowongan ini";
      setStatusError(
        `Gagal menyimpan status untuk ${jobLabel} ke ${newStatus}. ${detail} Coba pilih ulang statusnya.`
      );
    }
  };

  return (
    <div className="guide-shell">
      <div className="guide-workspace">
        {/* Left Compact Guide Rail */}
        <aside className="guide-rail" aria-label="Kontrol dan ringkasan LokerBang">
          {/* Decorative Organic Meadow-Green Corner Lobe */}
          <svg
            className="rail-lobe"
            viewBox="0 0 220 120"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 0H214C198 42 162 56 124 62C78 69 44 82 14 114L0 120V0Z"
              fill="var(--color-land)"
            />
          </svg>

          <header className="rail-brand">
            <a href="/" aria-label="Beranda LokerBang" className="rail-wordmark">
              LokerBang
            </a>
            <div className="rail-sync">
              <span
                className={`status-dot ${
                  isRunning
                    ? "status-dot--coral"
                    : sheetsConfigured
                      ? "status-dot--land"
                      : "status-dot--pond"
                }`}
                aria-hidden="true"
              />
              <span className="rail-sync__text">
                {isRunning
                  ? `Menarik data · ${elapsedSeconds}d`
                  : sheetsConfigured
                    ? "Job_Tracker · WIB"
                    : `Cache lokal (${source}) · WIB`}
              </span>
            </div>
          </header>

          <ScraperControls
            selectedRoles={selectedRoles}
            onToggleRole={(r) => handleToggle(selectedRoles, setSelectedRoles, r)}
            selectedLocations={selectedLocations}
            onToggleLocation={(l) =>
              handleToggle(selectedLocations, setSelectedLocations, l)
            }
            selectedPortals={selectedPortals}
            onTogglePortal={(p) =>
              handleToggle(selectedPortals, setSelectedPortals, p)
            }
            portalStatus={portalStatus}
            isRunning={isRunning}
            elapsedSeconds={elapsedSeconds}
            currentStep={currentStep}
            lastTelemetryText={lastTelemetryText}
            onRunScraper={handleRunScraper}
            onRefreshSheets={() => loadData(true)}
            isRefreshing={isRefreshing}
          />

          <StatsCards
            jobs={jobs}
            statusFilter={statusFilter}
            onSelectStatus={setStatusFilter}
          />
        </aside>

        {/* Right Main Job Ledger */}
        <main className="guide-main">
          <JobTable
            jobs={jobs}
            isLoading={isLoadingJobs}
            statusFilter={statusFilter}
            statusError={statusError}
            onDismissStatusError={() => setStatusError(null)}
            onStatusFilterChange={setStatusFilter}
            onStatusChange={handleStatusChange}
          />
        </main>
      </div>

      <footer className="guide-footer">
        <div className="guide-footer__inner">
          <span>
            LokerBang · Bandung Raya &amp; Jabodetabek (7 Portal Indonesia)
          </span>
          <span className="num">
            Jendela pantau ≤ 14 hari · Sinkronisasi Google Sheets (WIB UTC+7)
          </span>
        </div>
      </footer>
    </div>
  );
};
