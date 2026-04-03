import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line, Doughnut } from "react-chartjs-2";
import { useStore } from "../store/useStore";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Charts() {
  const { transactions } = useStore();

  // ---- Monthly grouping ----
  const months = {};
  transactions.forEach((t) => {
    const m = t.date.slice(0, 7);
    if (!months[m]) months[m] = { income: 0, expense: 0 };
    months[m][t.type] += t.amount;
  });

  const labels = Object.keys(months);

  let balance = 0;
  const balanceTrend = labels.map((m) => {
    balance += months[m].income - months[m].expense;
    return balance;
  });

  // ---- Category data ----
  const cat = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      cat[t.cat] = (cat[t.cat] || 0) + t.amount;
    });

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* LINE CHART */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
        <h3 className="mb-4 font-medium text-gray-200">
          Balance Trend
        </h3>

        <div className="h-[260px]">
          <Line
            data={{
              labels,
              datasets: [
                {
                  data: balanceTrend,
                  borderColor: "#f5b942",
                  backgroundColor: "rgba(245,185,66,0.1)",
                  fill: true,
                  tension: 0.4,
                  pointRadius: 4,
                },
              ],
            }}
            options={{
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
            }}
          />
        </div>
      </div>

      {/* DOUGHNUT */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
        <h3 className="mb-4 font-medium text-gray-200">
          Spending by Category
        </h3>

        <div className="h-[260px]">
          <Doughnut
            data={{
              labels: Object.keys(cat),
              datasets: [
                {
                  data: Object.values(cat),
                  backgroundColor: [
                    "#60a5fa",
                    "#f87171",
                    "#34d399",
                    "#fbbf24",
                    "#a78bfa",
                  ],
                  borderWidth: 0,
                  cutout: "70%",
                },
              ],
            }}
            options={{
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: "bottom",
                  labels: { color: "#9ca3af" },
                },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}