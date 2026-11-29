import { useState } from "react";
import { Button } from "@mui/material";
import { FileText, SlidersHorizontal } from "lucide-react";
import CustomReports from "./CustomReports";

// import RequisitionTracking from "./TrackingActivities";

function Reports() {
  const [selected, setSelected] = useState<
    "comprehensive" | "custom" | "Tracking"
  >("comprehensive");

  const buttonSx = (active: boolean) => ({
    textTransform: "none",
    fontSize: 12,
    fontWeight: 600,
    px: 2,
    py: 1,
    minHeight: 38,
    borderRadius: "7px",
    boxShadow: "none",
    border: active ? "1px solid #171717" : "1px solid #E5E7EB",
    color: active ? "#FFFFFF" : "#525252",
    backgroundColor: active ? "#171717" : "#FFFFFF",
    "&:hover": {
      backgroundColor: active ? "#292929" : "#FAFAFA",
      borderColor: active ? "#171717" : "#D4D4D4",
      boxShadow: "none",
    },
    "& .MuiButton-startIcon": {
      color: active ? "#FD7E02" : "#737373",
    },
  });

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white text-sm text-neutral-800">

      {/* HEADER */}
      <div className="shrink-0 border-b border-neutral-200 bg-white">
        <div className="flex flex-wrap items-center gap-5 px-5 py-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-800">
            <FileText size={19} />
          </div>

          <div className="mr-auto">
            <h2 className="text-[15px] font-semibold tracking-tight text-neutral-900">
              Reports & Analytics
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Generate and review detailed business reports.
            </p>
          </div>

          {/* REPORT SELECTION */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => setSelected("comprehensive")}
              variant="contained"
              disableElevation
              startIcon={<FileText size={15} />}
              sx={buttonSx(selected === "comprehensive")}
            >
              Comprehensive Report
            </Button>

            <Button
              onClick={() => setSelected("custom")}
              variant="contained"
              disableElevation
              startIcon={<SlidersHorizontal size={15} />}
              sx={buttonSx(selected === "custom")}
            >
              Custom Report
            </Button>
          </div>
        </div>
      </div>

      {/* REPORT CONTENT */}
      <div className="min-h-0 flex-1 overflow-y-auto bg-white p-5">

        {/* {selected === "comprehensive" && <ComprehensiveReports />} */}
        {selected === "custom" && 
        <CustomReports />} 

      </div>
    </div>
  );
}

export default Reports;