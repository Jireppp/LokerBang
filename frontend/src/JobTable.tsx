import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  RotateCcw,
  Search,
  Table2,
  X,
} from "lucide-react";
import { Job, JobStatus } from "./types";

interface JobTableProps {
  jobs: Job[];
  isLoading: boolean;
  statusFilter: string;
  statusError?: string | null;
  onDismissStatusError?: () => void;
  onStatusFilterChange: (status: string) => void;
  onStatusChange: (url: string, newStatus: JobStatus) => Promise<void>;
}

const STATUS_OPTIONS: JobStatus[] = [
  "New",
  "Saved",
  "Applied",
  "Interview",
  "Rejected",
];

const DEFAULT_ROLE_CATEGORIES = [
  "System Analyst",
  "IoT Engineer",
  "IT Support",
  "Product Support",
  "Technical Writer",
];

const METRO_JAKARTA_RE =
  /\b(jakarta|tangerang|tangsel|bsd|serpong|bekasi|cikarang|depok|bogor|jabodetabek)\b/i;

const PORTAL_NAMES = [
  "LinkedIn",
  "Jobstreet",
  "Glints",
  "Kalibrr",
  "Dealls",
  "Tech in Asia",
  "Indeed",
];

const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;
type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];

function getStatusPillModifier(status: JobStatus): string {
  switch (status) {
    case "New":
      return "status-pill--coral";
    case "Saved":
      return "status-pill--sun";
    case "Applied":
      return "status-pill--pond";
    case "Interview":
      return "status-pill--land";
    case "Rejected":
      return "status-pill--lilac";
    default:
      return "";
  }
}

function getDaysAgoInfo(dateStr: string): { label: string; isFresh: boolean } {
  if (!dateStr) {
    return { label: "Tidak tercatat", isFresh: false };
  }
  const posted = new Date(`${dateStr}T00:00:00+07:00`);
  if (Number.isNaN(posted.getTime())) {
    return { label: dateStr, isFresh: false };
  }
  const now = new Date();
  const diffDays = Math.max(
    0,
    Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24))
  );
  if (diffDays === 0) {
    return { label: `${dateStr} · Hari ini`, isFresh: true };
  }
  if (diffDays <= 3) {
    return { label: `${dateStr} · ${diffDays}h lalu`, isFresh: true };
  }
  return { label: `${dateStr} · ${diffDays}h lalu`, isFresh: false };
}

function buildPageList(
  currentPage: number,
  totalPages: number
): Array<number | "ellipsis"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) {
    pages.push("ellipsis");
  }
  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }
  if (right < totalPages - 1) {
    pages.push("ellipsis");
  }
  pages.push(totalPages);
  return pages;
}

export const JobTable: React.FC<JobTableProps> = ({
  jobs,
  isLoading,
  statusFilter,
  statusError,
  onDismissStatusError,
  onStatusFilterChange,
  onStatusChange,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");
  const [portalFilter, setPortalFilter] = useState<string>("All");
  const [locationFilter, setLocationFilter] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [updatingUrl, setUpdatingUrl] = useState<string | null>(null);

  const [pageSize, setPageSize] = useState<PageSize>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const availableRoles = useMemo(() => {
    const seen = new Map<string, string>();
    for (const rc of DEFAULT_ROLE_CATEGORIES) {
      seen.set(rc.toLowerCase(), rc);
    }
    for (const job of jobs) {
      const cat = (job.role_category || "").trim();
      if (cat && !seen.has(cat.toLowerCase())) {
        seen.set(cat.toLowerCase(), cat);
      }
    }
    return Array.from(seen.values());
  }, [jobs]);

  const extraCities = useMemo(() => {
    const cities = new Set<string>();
    for (const job of jobs) {
      const loc = (job.location || "").trim();
      if (!loc) continue;
      if (loc.toLowerCase().includes("bandung") || METRO_JAKARTA_RE.test(loc)) {
        continue;
      }
      const primary = loc.split(",")[0].trim();
      if (primary && !primary.toLowerCase().includes("remote")) {
        cities.add(primary);
      }
    }
    return Array.from(cities).sort((a, b) => a.localeCompare(b));
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (
        roleFilter !== "All" &&
        (job.role_category || "System Analyst").toLowerCase() !==
          roleFilter.toLowerCase()
      ) {
        return false;
      }
      if (
        portalFilter !== "All" &&
        job.platform.toLowerCase() !== portalFilter.toLowerCase()
      ) {
        return false;
      }
      if (statusFilter !== "All" && job.status !== statusFilter) {
        return false;
      }
      if (locationFilter !== "All") {
        const locLower = job.location.toLowerCase();
        if (locationFilter === "Bandung" && !locLower.includes("bandung")) {
          return false;
        }
        if (locationFilter === "Jakarta" && !METRO_JAKARTA_RE.test(job.location)) {
          return false;
        }
        if (
          locationFilter === "Remote" &&
          !/\b(remote|wfh|work\s*from\s*home)\b/i.test(job.location)
        ) {
          return false;
        }
        if (
          locationFilter !== "Bandung" &&
          locationFilter !== "Jakarta" &&
          locationFilter !== "Remote" &&
          !locLower.includes(locationFilter.toLowerCase())
        ) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = job.title.toLowerCase().includes(q);
        const matchCompany = job.company.toLowerCase().includes(q);
        const matchLoc = job.location.toLowerCase().includes(q);
        const matchRole = (job.role_category || "").toLowerCase().includes(q);
        if (!matchTitle && !matchCompany && !matchLoc && !matchRole) {
          return false;
        }
      }
      return true;
    });
  }, [jobs, roleFilter, portalFilter, statusFilter, locationFilter, searchQuery]);

  const totalItems = filteredJobs.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paginatedJobs = useMemo(
    () => filteredJobs.slice(startIdx, startIdx + pageSize),
    [filteredJobs, startIdx, pageSize]
  );

  const rangeStart = totalItems === 0 ? 0 : startIdx + 1;
  const rangeEnd = Math.min(startIdx + pageSize, totalItems);
  const pageItems = buildPageList(safePage, totalPages);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    roleFilter !== "All" ||
    portalFilter !== "All" ||
    locationFilter !== "All" ||
    statusFilter !== "All";

  const handleSelectStatus = async (url: string, nextStatus: JobStatus) => {
    setUpdatingUrl(url);
    try {
      await onStatusChange(url, nextStatus);
    } finally {
      setUpdatingUrl(null);
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setRoleFilter("All");
    setPortalFilter("All");
    setLocationFilter("All");
    onStatusFilterChange("All");
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    const heading = document.getElementById("ledger-heading");
    if (heading) {
      heading.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const paginationElement = !isLoading && totalItems > 0 && (
    <nav
      className={`pagination-bar ${
        viewMode === "grid" ? "pagination-bar--standalone" : ""
      }`}
      aria-label="Navigasi halaman lowongan"
    >
      <p className="pagination-bar__range num">
        {rangeStart}–{rangeEnd} dari {totalItems} posisi
      </p>

      <div className="pagination-bar__size">
        <span className="pagination-bar__size-label">Per halaman</span>
        <div
          className="page-size-group"
          role="group"
          aria-label="Jumlah lowongan per halaman"
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={pageSize === size}
              onClick={() => {
                setPageSize(size);
                setCurrentPage(1);
              }}
              className={`page-size-btn num ${
                pageSize === size ? "is-active" : ""
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="pagination-bar__pages">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => goToPage(safePage - 1)}
          aria-label="Halaman sebelumnya"
          className="page-nav-btn"
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>

        {pageItems.map((item, idx) =>
          item === "ellipsis" ? (
            <span key={`e-${idx}`} className="page-ellipsis" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`Halaman ${item}`}
              aria-current={safePage === item ? "page" : undefined}
              onClick={() => goToPage(item)}
              className={`page-num-btn num ${
                safePage === item ? "is-active" : ""
              }`}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => goToPage(safePage + 1)}
          aria-label="Halaman berikutnya"
          className="page-nav-btn"
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );

  return (
    <section className="ledger-workspace" aria-labelledby="ledger-heading">
      {/* Main Heading & Reset Action */}
      <div className="ledger-top">
        <h1 id="ledger-heading" className="ledger-heading">
          Daftar Lowongan Aktif
        </h1>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="reset-pill"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Atur ulang saringan</span>
          </button>
        )}
      </div>

      {/* Inline Status Update Error Banner */}
      {statusError && (
        <div className="error-banner" role="alert">
          <div className="error-banner__content">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{statusError}</span>
          </div>
          {onDismissStatusError && (
            <button
              type="button"
              onClick={onDismissStatusError}
              aria-label="Tutup pesan kesalahan"
              className="error-banner__close"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Capsule Search & Filter Toolbar */}
      <div className="filter-toolbar" role="search" aria-label="Saring daftar lowongan">
        <div className="search-capsule">
          <Search size={15} className="search-capsule__icon" aria-hidden="true" />
          <label htmlFor="filter-search" className="visually-hidden">
            Cari posisi, perusahaan, atau kota
          </label>
          <input
            id="filter-search"
            name="q"
            type="search"
            autoComplete="off"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari posisi atau perusahaan…"
            className="search-capsule__input"
          />
        </div>

        <div className="filter-capsules">
          <div className="select-capsule-wrap">
            <label htmlFor="filter-role" className="visually-hidden">
              Kategori role
            </label>
            <select
              id="filter-role"
              name="role_category"
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="select-capsule"
            >
              <option value="All">Semua Role</option>
              {availableRoles.map((rc) => (
                <option key={rc} value={rc}>
                  {rc}
                </option>
              ))}
            </select>
          </div>

          <div className="select-capsule-wrap">
            <label htmlFor="filter-portal" className="visually-hidden">
              Portal sumber
            </label>
            <select
              id="filter-portal"
              name="portal"
              value={portalFilter}
              onChange={(e) => {
                setPortalFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="select-capsule"
            >
              <option value="All">Semua Portal</option>
              {PORTAL_NAMES.map((pn) => (
                <option key={pn} value={pn}>
                  {pn}
                </option>
              ))}
            </select>
          </div>

          <div className="select-capsule-wrap">
            <label htmlFor="filter-location" className="visually-hidden">
              Wilayah kerja
            </label>
            <select
              id="filter-location"
              name="location"
              value={locationFilter}
              onChange={(e) => {
                setLocationFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="select-capsule"
            >
              <option value="All">Semua Wilayah</option>
              <option value="Bandung">Bandung</option>
              <option value="Jakarta">Jakarta &amp; Bodetabek</option>
              <option value="Remote">Remote / WFH</option>
              {extraCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="select-capsule-wrap">
            <label htmlFor="filter-status" className="visually-hidden">
              Status lamaran
            </label>
            <select
              id="filter-status"
              name="status"
              value={statusFilter}
              onChange={(e) => {
                onStatusFilterChange(e.target.value);
                setCurrentPage(1);
              }}
              className="select-capsule"
            >
              <option value="All">Semua Status</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div
            className="view-segmented"
            role="group"
            aria-label="Mode tampilan daftar"
          >
            <button
              type="button"
              aria-pressed={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className="view-segmented__btn"
            >
              <Table2 size={14} aria-hidden="true" />
              <span>Tabel</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className="view-segmented__btn"
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>Kartu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Loading / Empty / Table Card / Flat Cards Grid */}
      {isLoading ? (
        <div className="ledger-card">
          <div
            className="skeleton-stack"
            aria-busy="true"
            aria-label="Memuat daftar lowongan"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="skeleton-row" />
            ))}
          </div>
        </div>
      ) : totalItems === 0 ? (
        <div className="ledger-card">
          <div className="empty-well">
            <p className="empty-well__title">
              Belum ada lowongan yang cocok dengan filter ini.
            </p>
            <p className="empty-well__sub">
              Coba atur ulang saringan di atas atau klik Tarik Lowongan di panel kiri untuk mencari peluang terbaru.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="btn-capsule btn-capsule--secondary empty-well__btn"
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Tampilkan semua lowongan</span>
              </button>
            )}
          </div>
        </div>
      ) : viewMode === "table" ? (
        <div className="ledger-card">
          <div className="table-wrap">
            <table className="ledger-table">
              <thead>
                <tr>
                  <th scope="col" className="col-num">
                    #
                  </th>
                  <th scope="col">Posisi &amp; perusahaan</th>
                  <th scope="col">Role &amp; wilayah</th>
                  <th scope="col">Portal &amp; tayang</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="col-action">
                    Tautan
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedJobs.map((job, idx) => {
                  const dateInfo = getDaysAgoInfo(job.date_posted);
                  const rowNum = startIdx + idx + 1;
                  return (
                    <tr
                      key={job.url}
                      className={job.status === "New" ? "is-new-row" : undefined}
                    >
                      <td className="col-num num">{rowNum}.</td>
                      <td>
                        <div className="job-primary">
                          <span className="job-title" title={job.title}>
                            {job.title}
                          </span>
                          <span className="job-company" title={job.company}>
                            {job.company}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="job-role">
                          {job.role_category || "System Analyst"}
                        </div>
                        <div className="job-location" title={job.location}>
                          {job.location}
                        </div>
                      </td>
                      <td>
                        <div className="portal-meta">
                          <span className="portal-pill">{job.platform}</span>
                          {job.experience_level &&
                            job.experience_level !== "Not specified" && (
                              <span
                                className="level-sub"
                                title={job.experience_level}
                              >
                                {job.experience_level}
                              </span>
                            )}
                        </div>
                        <div
                          className={`date-sub num ${
                            dateInfo.isFresh ? "is-fresh" : ""
                          }`}
                        >
                          {dateInfo.label}
                        </div>
                      </td>
                      <td>
                        <select
                          name={`status-${job.url}`}
                          aria-label={`Status lamaran untuk ${job.title} di ${job.company}`}
                          disabled={updatingUrl === job.url}
                          value={job.status}
                          onChange={(e) =>
                            handleSelectStatus(
                              job.url,
                              e.target.value as JobStatus
                            )
                          }
                          className={`status-pill ${getStatusPillModifier(
                            job.status
                          )}`}
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="col-action">
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ledger-link"
                        >
                          <span>Buka</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {paginationElement}
        </div>
      ) : (
        <>
          <div className="cards-grid">
            {paginatedJobs.map((job, idx) => {
              const dateInfo = getDaysAgoInfo(job.date_posted);
              const rowNum = startIdx + idx + 1;
              return (
                <article
                  key={job.url}
                  className={`job-card ${
                    job.status === "New" ? "is-new-card" : ""
                  }`}
                >
                  <div className="job-card__head">
                    <span className="job-card__index num">#{rowNum}</span>
                    <span className="portal-pill">{job.platform}</span>
                  </div>

                  <div className="job-card__body">
                    <h2 className="job-card__title">{job.title}</h2>
                    <p className="job-card__company">{job.company}</p>

                    <dl className="job-card__dl">
                      <div>
                        <dt>Kategori</dt>
                        <dd>{job.role_category || "System Analyst"}</dd>
                      </div>
                      <div>
                        <dt>Wilayah</dt>
                        <dd>{job.location}</dd>
                      </div>
                      <div>
                        <dt>Tingkat</dt>
                        <dd>{job.experience_level || "Not specified"}</dd>
                      </div>
                      <div>
                        <dt>Tayang</dt>
                        <dd className={`num ${dateInfo.isFresh ? "is-fresh" : ""}`}>
                          {dateInfo.label}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="job-card__foot">
                    <select
                      name={`grid-status-${job.url}`}
                      aria-label={`Status lamaran untuk ${job.title} di ${job.company}`}
                      disabled={updatingUrl === job.url}
                      value={job.status}
                      onChange={(e) =>
                        handleSelectStatus(job.url, e.target.value as JobStatus)
                      }
                      className={`status-pill ${getStatusPillModifier(
                        job.status
                      )}`}
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ledger-link"
                    >
                      <span>Buka</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          {paginationElement}
        </>
      )}
    </section>
  );
};
