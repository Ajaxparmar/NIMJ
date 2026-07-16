"use client";

// app/upload-excel/page.tsx
// Sends the Excel file directly to the API as multipart/form-data.
// No client-side parsing needed — the server handles everything.

import { useState } from "react";

interface UploadStats {
  total: number;
  created: number;
  skipped_duplicate: number;
  skipped_no_volume: number;
  skipped_no_issue: number;
  errors: string[];
}

export default function ExcelUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [stats, setStats] = useState<UploadStats | null>(null);

  const handleUpload = async () => {
    if (!file) return;

    setStatus("uploading");
    setMessage("Uploading…");
    setStats(null);

    try {
      const formData = new FormData();
      formData.append("file", file);          // field name must be "file"

      const res = await fetch("/api/excel", {
        method: "POST",
        body: formData,
        // ⚠️ Do NOT set Content-Type manually — browser sets it with boundary
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error ?? "Upload failed");
      }

      setMessage(json.message);
      setStats(json.stats);
      setStatus("done");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload failed");
      setStatus("error");
    }
  };

  const statusColor = {
    idle: "#6b7280",
    uploading: "#2563eb",
    done: "#16a34a",
    error: "#dc2626",
  }[status];

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: 700 }}>
      <h2>Upload Articles from Excel</h2>

      <p style={{ color: "#6b7280", fontSize: 14 }}>
        Expected columns: <strong>Volume | Issue | Article No. | Title | Author(s) | Abstract | DOI</strong>
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center", margin: "1rem 0" }}>
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null);
            setStatus("idle");
            setMessage("");
            setStats(null);
          }}
        />

        <button
          onClick={handleUpload}
          disabled={!file || status === "uploading"}
          style={{
            padding: "0.5rem 1.25rem",
            background: file && status !== "uploading" ? "#2563eb" : "#94a3b8",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: file && status !== "uploading" ? "pointer" : "not-allowed",
            fontWeight: 600,
          }}
        >
          {status === "uploading" ? "Uploading…" : "Upload"}
        </button>
      </div>

      {message && (
        <p style={{ color: statusColor, fontWeight: 500 }}>
          {status === "uploading" ? "⏳ " : status === "done" ? "✅ " : "❌ "}
          {message}
        </p>
      )}

      {stats && (
        <div
          style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: 8,
            padding: "1rem 1.25rem",
            marginTop: "1rem",
          }}
        >
          <h4 style={{ margin: "0 0 0.75rem" }}>Upload Summary</h4>
          <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }}>
            <tbody>
              {[
                ["Total rows processed", stats.total],
                ["✅ Created", stats.created],
                ["⏭ Duplicates skipped", stats.skipped_duplicate],
                ["⚠️ Volume not found", stats.skipped_no_volume],
                ["⚠️ Issue not found", stats.skipped_no_issue],
              ].map(([label, val]) => (
                <tr key={label as string}>
                  <td style={{ padding: "4px 12px 4px 0", color: "#374151" }}>{label}</td>
                  <td style={{ padding: "4px 0", fontWeight: 600 }}>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {stats.errors.length > 0 && (
            <>
              <h5 style={{ marginTop: "1rem", color: "#dc2626" }}>
                Errors ({stats.errors.length})
              </h5>
              <div
                style={{
                  maxHeight: 200,
                  overflowY: "auto",
                  background: "#fff1f2",
                  border: "1px solid #fecaca",
                  borderRadius: 6,
                  padding: "0.5rem",
                  fontSize: 13,
                }}
              >
                {stats.errors.map((e, i) => (
                  <div key={i} style={{ color: "#991b1b", padding: "2px 0" }}>
                    {e}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
