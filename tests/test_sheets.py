from datetime import date, datetime
import gspread

from scraper import HEADER, WIB, JobPosting, SheetsSync

NOW = datetime(2026, 11, 12, 10, 0, 0, tzinfo=WIB)


class FakeWorksheet:
    def __init__(self, title: str, rows: list[list[str]] | None = None) -> None:
        self.title = title
        self.id = 0
        self.row_count = 1000
        self.rows: list[list[str]] = [list(r) for r in (rows or [])]
        self.append_rows_calls: list[tuple[list[list[str]], str | None]] = []
        self.batch_format_calls: list[list[dict]] = []
        self.freeze_calls: list[int] = []
        self.basic_filter_calls: list[tuple[int, int, int, int]] = []

    def get_all_values(self) -> list[list[str]]:
        return [list(r) for r in self.rows]

    def append_row(self, values: list[str], value_input_option: str | None = None) -> None:
        self.rows.append(list(values))

    def append_rows(
        self,
        values: list[list[str]],
        value_input_option: str | None = None,
    ) -> None:
        self.append_rows_calls.append(([list(r) for r in values], value_input_option))
        for r in values:
            self.rows.append(list(r))

    def clear(self) -> None:
        self.rows.clear()

    def update(self, values: list[list[str]], value_input_option: str | None = None) -> None:
        self.rows = [list(r) for r in values]

    def resize(self, rows: int | None = None, cols: int | None = None) -> None:
        pass

    def update_cell(self, row: int, col: int, value: str) -> None:
        while len(self.rows[row - 1]) < col:
            self.rows[row - 1].append("")
        self.rows[row - 1][col - 1] = value

    def delete_rows(self, start_index: int, end_index: int | None = None) -> None:
        end = end_index if end_index is not None else start_index
        del self.rows[start_index - 1 : end]

    def batch_format(self, formats: list[dict]) -> None:
        self.batch_format_calls.append(formats)

    def freeze(self, rows: int | None = None, cols: int | None = None) -> None:
        if rows is not None:
            self.freeze_calls.append(rows)

    def set_basic_filter(self, first_row: int, first_col: int, last_row: int, last_col: int) -> None:
        self.basic_filter_calls.append((first_row, first_col, last_row, last_col))


class FakeSpreadsheet:
    def __init__(self, worksheets: dict[str, FakeWorksheet] | None = None) -> None:
        self._worksheets: dict[str, FakeWorksheet] = worksheets or {}
        self.batch_update_calls: list[dict] = []

    def fetch_sheet_metadata(self) -> dict:
        return {"sheets": [{"properties": {"sheetId": 0}, "conditionalFormats": []}]}

    def batch_update(self, body: dict) -> None:
        self.batch_update_calls.append(body)

    def worksheet(self, title: str) -> FakeWorksheet:
        if title not in self._worksheets:
            raise gspread.WorksheetNotFound(title)
        return self._worksheets[title]

    def add_worksheet(self, title: str, rows: int, cols: int) -> FakeWorksheet:
        ws = FakeWorksheet(title)
        self._worksheets[title] = ws
        return ws


def test_sync_creates_worksheet_and_header():
    sp = FakeSpreadsheet()
    syncer = SheetsSync(sp, sheet_name="Job_Tracker")
    ws = sp.worksheet("Job_Tracker")
    assert ws.rows == [HEADER]
    assert syncer.existing_urls() == set()


def test_sync_skips_existing_normalized_url():
    existing_row = [
        "2026-11-11 09:00:00",
        "System Analyst",
        "System Analyst",
        "PT Elnusa Tbk",
        "Jakarta, Indonesia",
        "LinkedIn",
        "2026-11-05",
        "Entry/Fresh Graduate",
        "https://id.linkedin.com/jobs/view/system-analyst-at-pt-elnusa-tbk-4487719677?position=1&refId=abc",
        "Applied",
    ]
    ws = FakeWorksheet("Job_Tracker", rows=[HEADER, existing_row])
    sp = FakeSpreadsheet({"Job_Tracker": ws})
    syncer = SheetsSync(sp, sheet_name="Job_Tracker")

    dup_posting = JobPosting(
        title="System Analyst",
        company="PT Elnusa Tbk",
        location="Jakarta, Indonesia",
        platform="LinkedIn",
        url="https://www.linkedin.com/jobs/view/4487719677",
        date_posted=date(2026, 11, 5),
        experience_level="Entry/Fresh Graduate",
        role_category="System Analyst",
    )
    added = syncer.sync([dup_posting], NOW)
    assert added == 0
    assert ws.append_rows_calls == []


def test_sync_appends_in_single_batch():
    ws = FakeWorksheet("Job_Tracker", rows=[HEADER])
    sp = FakeSpreadsheet({"Job_Tracker": ws})
    syncer = SheetsSync(sp, sheet_name="Job_Tracker")

    postings = [
        JobPosting(
            title=f"IoT Engineer {i}",
            company="PT X",
            location="Bandung",
            platform="Jobstreet",
            url=f"https://id.jobstreet.com/id/job/{100 + i}",
            date_posted=date(2026, 11, 10),
            role_category="IoT Engineer",
        )
        for i in range(3)
    ]
    added = syncer.sync(postings, NOW)
    assert added == 3
    assert len(ws.append_rows_calls) == 1
    rows_arg, opt_arg = ws.append_rows_calls[0]
    assert len(rows_arg) == 3
    assert opt_arg == "RAW"


def test_sync_does_not_touch_existing_rows():
    existing_row = [
        "2026-11-10 08:00:00",
        "System Analyst",
        "System Analyst",
        "PT A",
        "Jakarta",
        "Jobstreet",
        "2026-11-09",
        "Junior",
        "https://id.jobstreet.com/id/job/111",
        "Applied",
    ]
    ws = FakeWorksheet("Job_Tracker", rows=[HEADER, existing_row])
    sp = FakeSpreadsheet({"Job_Tracker": ws})
    syncer = SheetsSync(sp, sheet_name="Job_Tracker")

    new_posting = JobPosting(
        title="IoT Engineer",
        company="PT B",
        location="Bekasi",
        platform="Glints",
        url="https://glints.com/id/opportunities/jobs/iot-engineer/222",
        date_posted=date(2026, 11, 11),
        role_category="IoT Engineer",
    )
    added = syncer.sync([new_posting], NOW)
    assert added == 1
    assert ws.rows[1] == existing_row
    assert ws.rows[1][9] == "Applied"
    assert ws.rows[2][9] == "New"


def test_migrates_legacy_9_column_sheet_without_data_loss():
    legacy_header = [
        "Timestamp_Scraped",
        "Job_Title",
        "Company",
        "Location",
        "Platform",
        "Date_Posted",
        "Experience_Level",
        "Job_URL",
        "Status",
    ]
    legacy_row_1 = [
        "2026-11-10 08:00:00",
        "Junior System Analyst",
        "PT A",
        "Jakarta",
        "Jobstreet",
        "2026-11-09",
        "Junior",
        "https://id.jobstreet.com/id/job/111",
        "Applied",
    ]
    legacy_row_2 = [
        "2026-11-10 08:05:00",
        "Hardware & IoT Engineer",
        "PT B",
        "Bandung",
        "LinkedIn",
        "2026-11-08",
        "Entry/Fresh Graduate",
        "https://www.linkedin.com/jobs/view/222",
        "Interview",
    ]
    ws = FakeWorksheet("Job_Tracker", rows=[legacy_header, legacy_row_1, legacy_row_2])
    sp = FakeSpreadsheet({"Job_Tracker": ws})
    syncer = SheetsSync(sp, sheet_name="Job_Tracker")

    assert ws.rows[0] == HEADER
    assert len(ws.rows) == 3
    assert ws.rows[1] == [
        "2026-11-10 08:00:00",
        "System Analyst",
        "Junior System Analyst",
        "PT A",
        "Jakarta",
        "Jobstreet",
        "2026-11-09",
        "Junior",
        "https://id.jobstreet.com/id/job/111",
        "Applied",
    ]
    assert ws.rows[2] == [
        "2026-11-10 08:05:00",
        "IoT Engineer",
        "Hardware & IoT Engineer",
        "PT B",
        "Bandung",
        "LinkedIn",
        "2026-11-08",
        "Entry/Fresh Graduate",
        "https://www.linkedin.com/jobs/view/222",
        "Interview",
    ]
    assert syncer.existing_urls() == {
        "https://id.jobstreet.com/id/job/111",
        "https://www.linkedin.com/jobs/view/222",
    }


def test_upsert_job_row_only_persists_non_new_and_clear_preserves_header():
    ws = FakeWorksheet("Job_Tracker", rows=[HEADER])
    sp = FakeSpreadsheet({"Job_Tracker": ws})
    syncer = SheetsSync(sp, sheet_name="Job_Tracker")

    job = {
        "timestamp_scraped": "2026-12-06 21:00:00",
        "role_category": "Data Analyst",
        "title": "Junior Data Analyst",
        "company": "PT Data Nusantara",
        "location": "Surabaya",
        "platform": "LinkedIn",
        "date_posted": "2026-12-05",
        "experience_level": "Junior",
        "url": "https://www.linkedin.com/jobs/view/999000111",
        "status": "New",
    }

    assert syncer.upsert_job_row(job) == "skipped"
    assert len(ws.rows) == 1

    job["status"] = "Saved"
    assert syncer.upsert_job_row(job) == "inserted"
    assert len(ws.rows) == 2
    assert ws.rows[1][9] == "Saved"

    job["status"] = "Applied"
    assert syncer.upsert_job_row(job) == "updated"
    assert len(ws.rows) == 2
    assert ws.rows[1][9] == "Applied"

    job["status"] = "New"
    assert syncer.upsert_job_row(job) == "deleted"
    assert len(ws.rows) == 1

    job["status"] = "Interview"
    syncer.upsert_job_row(job)
    assert len(ws.rows) == 2
    deleted = syncer.clear_data_rows()
    assert deleted == 1
    assert ws.rows == [HEADER]


def test_style_worksheet_applies_header_colors_freeze_and_status_rules():
    ws = FakeWorksheet("Job_Tracker", rows=[HEADER])
    ws.row_count = 500
    sp = FakeSpreadsheet({"Job_Tracker": ws})
    syncer = SheetsSync(sp, sheet_name="Job_Tracker")

    syncer.style_worksheet()

    assert ws.freeze_calls[-1] == 1
    assert ws.basic_filter_calls[-1] == (1, 1, 500, len(HEADER))
    assert len(ws.batch_format_calls) >= 1
    header_ranges = {entry["range"] for entry in ws.batch_format_calls[-1]}
    for col in ("A1", "B1", "C1", "D1", "E1", "F1", "G1", "H1", "I1", "J1"):
        assert col in header_ranges

    reqs = sp.batch_update_calls[-1]["requests"]
    assert any("setDataValidation" in r for r in reqs)
    cond_rules = [r for r in reqs if "addConditionalFormatRule" in r]
    assert len(cond_rules) == 6  # 5 Status pill colors + 1 alternating row rule
