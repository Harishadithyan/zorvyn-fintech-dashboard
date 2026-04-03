import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import { useStore } from "../store/useStore";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Insights() {
  const { transactions } = useStore();

  // ---- totals ----
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const savingsRate = income ? ((income - expense) / income) * 100 : 0;
  const ratio = expense ? (income / expense).toFixed(2) : 0;

  // ---- category ----
  const cat = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      cat[t.cat] = (cat[t.cat] || 0) + t.amount;
    });

  const topCategory = Object.entries(cat).sort((a, b) => b[1] - a[1])[0];

  // ---- monthly bar chart ----
  const months = {};
  transactions.forEach((t) => {
    const m = t.date.slice(0, 7);
    if (!months[m]) months[m] = { income: 0, expense: 0 };
    months[m][t.type] += t.amount;
  });

  const labels = Object.keys(months);
  const incomeData = labels.map((m) => months[m].income);
  const expenseData = labels.map((m) => months[m].expense);

  const barData = {
    labels,
    datasets: [
      {
        label: "Income",
        data: incomeData,
        backgroundColor: "#22c55e",
      },
      {
        label: "Expenses",
        data: expenseData,
        backgroundColor: "#ef4444",
      },
    ],
  };

  return (
    <div className="p-6 text-white">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Insights</h1>
        <p className="text-gray-400 text-sm">
          Financial analytics overview
        </p>
      </div>

      {/* TOP CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card title="Highest Spending" value={topCategory?.[0] || "N/A"} sub={`$${topCategory?.[1] || 0}`} />
        <Card title="Savings Rate" value={`${savingsRate.toFixed(0)}%`} sub="Based on income vs expense" />
        <Card title="Income vs Spend" value={`${ratio}x`} sub="Efficiency ratio" />
      </div>

      {/* BOTTOM */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* BAR CHART */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="mb-4 font-medium">
            Monthly Income vs Expenses
          </h3>

          <div className="h-[260px]">
            <Bar
              data={barData}
              options={{
                maintainAspectRatio: false,
              }}
            />
          </div>
        </div>

        {/* CATEGORY BARS */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="mb-4 font-medium">
            Category Breakdown
          </h3>

          <div className="space-y-4">
            {Object.entries(cat).map(([key, value]) => {
              const max = Math.max(...Object.values(cat));
              const width = (value / max) * 100;

              return (
                <div key={key}>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>{key}</span>
                    <span>${value}</span>
                  </div>

                  <div className="w-full bg-gray-800 h-2 rounded-full">
                    <div
                      className="h-2 rounded-full bg-blue-400"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// 🔥 reusable card
function Card({ title, value, sub }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-xl font-semibold mt-2">{value}</h2>
      <p className="text-gray-400 text-sm mt-1">{sub}</p>
    </div>
  );
}