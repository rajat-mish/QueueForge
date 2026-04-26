import { useMemo, useState } from "react";
import API from "../api";

const initialPayloads = {
  email: {
    to: "rajat@example.com",
    subject: "Welcome to QueueForge",
    body: "This is a test email job",
    shouldFail: false,
  },
  csv: {
    fileName: "users.csv",
    operation: "import-users",
  },
  image: {
    fileName: "sample.png",
    width: 800,
    height: 600,
  },
};

const JobForm = ({ onJobCreated, darkMode = false }) => {
  const [type, setType] = useState("email");
  const [payloadText, setPayloadText] = useState(
    JSON.stringify(initialPayloads.email, null, 2)
  );
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const prettyTemplate = useMemo(() => {
    return JSON.stringify(initialPayloads[type], null, 2);
  }, [type]);

  const handleTypeChange = (e) => {
    const selectedType = e.target.value;
    setType(selectedType);
    setPayloadText(JSON.stringify(initialPayloads[selectedType], null, 2));
    setMessage("");
    setIsError(false);
  };

  const handleUseTemplate = () => {
    setPayloadText(prettyTemplate);
    setMessage("");
    setIsError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    setIsError(false);

    try {
      const parsedPayload = JSON.parse(payloadText);

      const response = await API.post("/jobs", {
        type,
        payload: parsedPayload,
      });

      setMessage(
        `Job created successfully. Job ID: ${response.data?.data?.jobId || "N/A"}`
      );
      setIsError(false);

      if (onJobCreated) {
        await onJobCreated();
      }
    } catch (error) {
      console.error("Create job error:", error);

      if (error instanceof SyntaxError) {
        setMessage("Invalid JSON payload. Please fix the payload format.");
      } else {
        setMessage(
          error.response?.data?.message || "Failed to create job. Please try again."
        );
      }

      setIsError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const cardClass = darkMode
    ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm"
    : "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm";

  const labelClass = darkMode
    ? "mb-2 block text-sm font-medium text-slate-300"
    : "mb-2 block text-sm font-medium text-slate-700";

  const inputClass = darkMode
    ? "w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-blue-500"
    : "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500";

  const textareaClass = darkMode
    ? "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm text-slate-100 outline-none transition focus:border-blue-500"
    : "w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-800 outline-none transition focus:border-blue-500";

  return (
    <div className={cardClass}>
      <div className="mb-5">
        <h2 className={darkMode ? "text-xl font-semibold text-slate-100" : "text-xl font-semibold text-slate-900"}>
          Create New Job
        </h2>
        <p className={darkMode ? "text-sm text-slate-400" : "text-sm text-slate-500"}>
          Submit email, CSV, or image jobs directly from the dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className={labelClass}>Job Type</label>
          <select value={type} onChange={handleTypeChange} className={inputClass}>
            <option value="email">Email</option>
            <option value="csv">CSV</option>
            <option value="image">Image</option>
          </select>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className={labelClass}>Payload (JSON)</label>
            <button
              type="button"
              onClick={handleUseTemplate}
              className={
                darkMode
                  ? "rounded-xl border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800"
                  : "rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
              }
            >
              Use Template
            </button>
          </div>

          <textarea
            value={payloadText}
            onChange={(e) => setPayloadText(e.target.value)}
            rows={10}
            className={textareaClass}
            placeholder='{"to":"rajat@example.com","subject":"Hello","body":"Test"}'
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
          >
            {submitting ? "Creating Job..." : "Create Job"}
          </button>

          <span className={darkMode ? "text-xs text-slate-500" : "text-xs text-slate-400"}>
            Tip: edit payload to simulate different job inputs.
          </span>
        </div>

        {message && (
          <div
            className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
              isError
                ? "border-rose-200 bg-rose-50 text-rose-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-700"
            }`}
          >
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

export default JobForm;