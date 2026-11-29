
import { Button } from "@mui/material";
import {
  FileText,
  CalendarDays,
  SlidersHorizontal,
  RotateCcw,
  ChevronDown,
  CalendarRange,
  FileBarChart,
} from "lucide-react";
import { useState, type ChangeEvent } from "react";
import API from "../../../components/configuration/API";
import { useNavigate } from "react-router-dom";

const CustomReports = () => {







  const inputClass =
    "h-11 w-full rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-700 outline-none transition focus:border-[#FD7E02] disabled:cursor-not-allowed disabled:border-neutral-200 disabled:bg-neutral-100 disabled:text-neutral-400";

  const labelClass =
    "mb-2 block text-[11px] font-semibold text-neutral-700";

  const [CustomDateRange, setCustomDateRange] = useState("");
  const [StartDate, setStartDate] = useState("");
  const [EndDate, setEndDate] = useState("");
  const [Loading, setLoading] = useState(false);

  function ClearFilters() {
    setCustomDateRange("");
    setStartDate("");
    setEndDate("");
  }

  // API REQUEST


  const navigate = useNavigate()






// HALF YEAR
// GENERATE REPORT
async function GenerateReports(data: {
  date: string;
  startDate?: string;
  endDate?: string;
}) {
  try {
    setLoading(true);

    const response = await API.post("/generate-machluxe-reports", data);

    console.log("Generated Report:", response.data);

    if (!response.data?.data) {
      throw new Error("Report data was not returned by the server.");
    }

    navigate("/generated-report", {
      state: response.data.data,
    });

    return response.data;
  } catch (error: any) {
    console.error(
      "Report generation failed:",
      error.response?.data || error.message
    );

    return null;
  } finally {
    setLoading(false);
  }
}

// HALF YEAR
async function HandleHalfYear() {
  setCustomDateRange("half-year");
  setStartDate("");
  setEndDate("");

  return await GenerateReports({
    date: "half-year",
  });
}

// FULL YEAR
async function HandleFullYear() {
  setCustomDateRange("full-year");
  setStartDate("");
  setEndDate("");

  return await GenerateReports({
    date: "full-year",
  });
}

// SELECTED / CUSTOM DATE
async function HandleGenerateSelectedReport() {
  if (
    CustomDateRange === "half-year" ||
    CustomDateRange === "full-year"
  ) {
    return;
  }

  if (CustomDateRange) {
    return await GenerateReports({
      date: CustomDateRange,
    });
  }

  if (!StartDate || !EndDate) {
    console.error("Please select both start and end dates.");
    return;
  }

  if (new Date(StartDate) > new Date(EndDate)) {
    console.error("Start date cannot be after end date.");
    return;
  }

  return await GenerateReports({
    date: "custom",
    startDate: StartDate,
    endDate: EndDate,
  });
}

  const InvalidDateRange =
    !CustomDateRange &&
    (!StartDate || !EndDate || StartDate > EndDate);

  const DisableDateInputs = CustomDateRange !== "";

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-5">
      {/* PAGE INTRO */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-5 w-[3px] rounded-full bg-[#FD7E02]" />
            <h2 className="text-base font-bold tracking-tight text-neutral-900">
              Custom Report Builder
            </h2>
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            Build detailed reports using your preferred filters and data fields.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
          <FileText size={15} />
          <span>Report Centre</span>
          <span className="text-neutral-300">/</span>
          <span className="text-[#FD7E02]">Custom Reports</span>
        </div>
      </div>

      {/* REPORT FILTERS */}
      <section className="overflow-hidden rounded-xl">
        <div className="flex items-center gap-3 border-b border-neutral-100 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#171717] text-[#FD7E02]">
            <SlidersHorizontal size={17} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-neutral-900">
              Report Filters
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* DATE RANGE */}
          <div>
            <label className={labelClass}>Date Range</label>
            <div className="relative">
              <select
                value={CustomDateRange}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setCustomDateRange(e.currentTarget.value)
                }
                className={`${inputClass} appearance-none pr-9`}
              >
                <option value="">Select date range</option>
                <option value="this_month">This Month</option>
                <option value="last_month">Last Month</option>
                <option value="last_6_months">Last 6 Months</option>
                <option value="this_week">This Week</option>
                <option value="today">Today</option>
              </select>

              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                size={15}
              />
            </div>
          </div>

          {/* START DATE */}
          <div>
            <label className={labelClass}>Start Date</label>
            <div className="relative">
              <CalendarDays
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FD7E02]"
              />
              <input
                disabled={DisableDateInputs}
                value={StartDate}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setStartDate(e.currentTarget.value)
                }
                type="date"
                max={EndDate || undefined}
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>

          {/* END DATE */}
          <div>
            <label className={labelClass}>End Date</label>
            <div className="relative">
              <CalendarDays
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FD7E02]"
              />
              <input
                disabled={DisableDateInputs}
                value={EndDate}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setEndDate(e.currentTarget.value)
                }
                type="date"
                min={StartDate || undefined}
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-neutral-100 px-5 py-4 sm:flex-row sm:items-center">
          {/* CLEAR FILTERS */}
          <Button
            variant="text"
            onClick={ClearFilters}
            startIcon={<RotateCcw size={14} />}
            sx={{
              textTransform: "none",
              fontSize: 12,
              fontWeight: 600,
              color: "#737373",
              "&:hover": {
                color: "#171717",
                backgroundColor: "#F5F5F5",
              },
            }}
          >
            Clear Filters
          </Button>

          <div className="flex flex-wrap items-center justify-end gap-3">
            {/* HALF YEAR */}
            <Button
              variant="contained"
              disableElevation
              disabled={Loading}
              onClick={HandleHalfYear}
              startIcon={<CalendarDays size={15} />}
              sx={{
                height: 40,
                px: 2.5,
                borderRadius: "8px",
                backgroundColor: "#FFF3E6",
                color: "#C45A00",
                border: "1px solid #FED7AA",
                textTransform: "none",
                fontSize: 12,
                fontWeight: 700,
                "&:hover": {
                  backgroundColor: "#FFE5CC",
                },
              }}
            >
              Half Year
            </Button>

            {/* FULL YEAR */}
            <Button
              variant="contained"
              disableElevation
              disabled={Loading}
              onClick={HandleFullYear}
              startIcon={<CalendarRange size={15} />}
              sx={{
                height: 40,
                px: 2.5,
                borderRadius: "8px",
                backgroundColor: "#EAF2FF",
                color: "#1D4ED8",
                border: "1px solid #BFDBFE",
                textTransform: "none",
                fontSize: 12,
                fontWeight: 700,
                "&:hover": {
                  backgroundColor: "#DBEAFE",
                },
              }}
            >
              Full Year
            </Button>

            {/* GENERATE SELECTED REPORT */}
            <Button
              onClick={HandleGenerateSelectedReport}
              variant="contained"
              disableElevation
              disabled={InvalidDateRange || Loading}
              startIcon={<FileBarChart size={15} />}
              sx={{
                height: 40,
                px: 3,
                borderRadius: "8px",
                backgroundColor: "#171717",
                color: "#FFFFFF",
                textTransform: "none",
                fontSize: 12,
                fontWeight: 600,
                "& .MuiButton-startIcon": {
                  color: "#FD7E02",
                },
                "&:hover": {
                  backgroundColor: "#292929",
                },
              }}
            >
              {Loading ? "Generating..." : "Generate Report"}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomReports;
