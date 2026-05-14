"use client";

import { useState } from "react";

interface TestResult {
  method: string;
  url: string;
  status: number;
  statusText: string;
  body: string;
}

const presets: { label: string; method: string; url: string; body?: string }[] = [
  { label: "GET Health (200)", method: "GET", url: "/api/health" },
  { label: "HEAD Health (200)", method: "HEAD", url: "/api/health" },
  { label: "GET Battle (200)", method: "GET", url: "/api/battle?fighter=optimus" },
  {
    label: "POST Battle (200)",
    method: "POST",
    url: "/api/battle",
    body: JSON.stringify({ challenger: "optimus", opponent: "megatron" }),
  },
  { label: "GET Megatron (500)", method: "GET", url: "/api/megatron" },
  { label: "GET Secret (401)", method: "GET", url: "/api/secret" },
  { label: "GET Unknown (404)", method: "GET", url: "/api/does-not-exist" },
  { label: "GET Redirect 301", method: "GET", url: "/api/redirect?type=permanent" },
  { label: "GET Redirect 302", method: "GET", url: "/api/redirect?type=temporary" },
];

export default function ApiTesterPage() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(false);

  const runTest = async (method: string, url: string, body?: string) => {
    setLoading(true);
    try {
      const opts: RequestInit = { method, redirect: "manual" };
      if (body && ["POST", "PUT", "PATCH"].includes(method)) {
        opts.headers = { "Content-Type": "application/json" };
        opts.body = body;
      }
      const res = await fetch(url, opts);
      let text = "";
      try {
        text = await res.text();
      } catch {
        text = "(no body)";
      }
      setResults((prev) => [
        { method, url, status: res.status, statusText: res.statusText, body: text },
        ...prev,
      ]);
    } catch (err) {
      setResults((prev) => [
        { method, url, status: 0, statusText: "Network Error", body: String(err) },
        ...prev,
      ]);
    }
    setLoading(false);
  };

  const runAll = async () => {
    for (const p of presets) {
      await runTest(p.method, p.url, p.body);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto", padding: "0 2rem" }}>
      <h1 style={{ fontSize: "2rem", color: "#c8102e", marginBottom: "0.5rem" }}>
        API Tester
      </h1>
      <p style={{ color: "#bbb", marginBottom: "1.5rem" }}>
        Click buttons to fire requests. Each click generates an entry in your access logs.
      </p>

      <div style={{ marginBottom: "1rem" }}>
        <button
          onClick={runAll}
          disabled={loading}
          style={{
            background: "#c8102e",
            color: "white",
            border: "none",
            padding: "0.6rem 1.2rem",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
            opacity: loading ? 0.5 : 1,
          }}
        >
          ▶ Run All ({presets.length})
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "0.5rem",
          marginBottom: "2rem",
        }}
      >
        {presets.map((t, i) => (
          <button
            key={i}
            onClick={() => runTest(t.method, t.url, t.body)}
            disabled={loading}
            style={{
              textAlign: "left",
              padding: "0.6rem 0.8rem",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#f4f4f7",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "0.85rem",
              opacity: loading ? 0.5 : 1,
            }}
          >
            <span style={{ fontFamily: "monospace", fontWeight: "bold", color: "#58a6ff" }}>
              {t.method}
            </span>{" "}
            {t.label}
          </button>
        ))}
      </div>

      <h2 style={{ fontSize: "1.3rem", marginBottom: "0.75rem" }}>
        Results ({results.length})
      </h2>
      {results.length === 0 && (
        <p style={{ color: "#888", fontStyle: "italic" }}>No requests fired yet.</p>
      )}
      {results.map((r, i) => (
        <div
          key={i}
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: "0.75rem 1rem",
            borderRadius: "6px",
            marginBottom: "0.5rem",
            fontFamily: "monospace",
            fontSize: "0.85rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <span style={{ fontWeight: "bold", color: "#58a6ff" }}>{r.method}</span>
            <span style={{ color: "#ddd" }}>{r.url}</span>
            <span
              style={{
                marginLeft: "auto",
                padding: "0.15rem 0.6rem",
                borderRadius: "4px",
                color: "white",
                fontSize: "0.75rem",
                background:
                  r.status >= 500
                    ? "#dc2626"
                    : r.status >= 400
                    ? "#ea580c"
                    : r.status >= 300
                    ? "#ca8a04"
                    : r.status >= 200
                    ? "#16a34a"
                    : "#6b7280",
              }}
            >
              {r.status} {r.statusText}
            </span>
          </div>
          {r.body && (
            <pre
              style={{
                marginTop: "0.4rem",
                padding: "0.4rem",
                background: "rgba(0,0,0,0.3)",
                borderRadius: "4px",
                fontSize: "0.75rem",
                whiteSpace: "pre-wrap",
                wordBreak: "break-all",
                maxHeight: "120px",
                overflowY: "auto",
              }}
            >
              {r.body.length > 400 ? r.body.slice(0, 400) + "..." : r.body}
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
