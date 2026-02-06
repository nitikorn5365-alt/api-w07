"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

type Row = {
  distributor: string;
  total_gross_sum: number | string;
};

export const options = {
  responsive: true,
  maintainAspectRatio: false, // ✅ ให้กราฟยืดตามความสูง container
  plugins: {
    legend: { position: "top" as const },
    title: { display: true, text: "Top 10 Distributors by Total Gross" },
  },
};

// ✅ เผื่อ API ส่งตัวเลขเป็น string (มี comma) จะไม่ NaN
const toNumber = (v: unknown) => Number(String(v ?? "0").replace(/,/g, ""));

async function getData(): Promise<Row[]> {
  const res = await fetch("/api/graph03", { cache: "no-store" });
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);

  const json = await res.json();
  // รองรับทั้งแบบ [...] และ { data: [...] }
  const arr = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
  return arr;
}

export default function PieChart01() {
  const [labels, setLabels] = useState<string[]>([]);
  const [values, setValues] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const colors = useMemo(
    () =>
      labels.map(
        (_, i) =>
          `hsl(${(i * 360) / Math.max(labels.length, 1)}, 70%, 60%)`
      ),
    [labels]
  );

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const rows = await getData();

        const newLabels = rows.map((r) => String(r.distributor ?? ""));
        const newValues = rows.map((r) => toNumber(r.total_gross_sum));

        if (!alive) return;
        setLabels(newLabels);
        setValues(newValues);
      } catch (e: unknown) {
        if (!alive) return;
        setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  if (loading) return <div>Loading chart...</div>;
  if (error) return <div style={{ color: "red" }}>Chart error: {error}</div>;
  if (labels.length === 0) return <div>No data</div>;

  const data = {
    labels,
    datasets: [
      {
        label: "Total Gross",
        data: values,
        backgroundColor: colors,
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ height: 420, width: "100%" }}>
      <Pie data={data} options={options} />
    </div>
  );
}
