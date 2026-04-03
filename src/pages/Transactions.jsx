import { useStore } from "../store/useStore";
import { useState } from "react";
import { formatINR } from "../utils/format";

export default function Transactions() {
  const { transactions, role, addTransaction } = useStore();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    desc: "",
    cat: "",
    amount: "",
    type: "expense",
    date: "",
  });

  // 🔍 filter
  const filtered = transactions.filter((t) => {
    const matchSearch = t.desc
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchType =
      typeFilter === "all" ? true : t.type === typeFilter;

    return matchSearch && matchType;
  });

  // 📤 CSV export
  const exportCSV = () => {
    const headers = ["Description", "Category", "Date", "Type", "Amount"];

    const rows = filtered.map((t) => [
      t.desc,
      t.cat,
      t.date,
      t.type,
      t.amount,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "transactions.csv";
    link.click();
  };

  return (
    <div className="text-white">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Transactions</h1>
        <p className="text-gray-400 text-sm">
          Manage your financial activity
        </p>
      </div>

      {/* ACTION BAR */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          placeholder="Search..."
          className="flex-1 px-4 py-2 rounded-xl bg-[#0f172a] border border-white/10"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2 rounded-xl bg-[#0f172a] border border-white/10"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button
          onClick={exportCSV}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20"
        >
          Export CSV
        </button>

        {/* ADMIN ONLY */}
        {role === "admin" && (
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-xl bg-yellow-500/20 text-yellow-400"
          >
            + Add
          </button>
        )}
      </div>

      {/* TABLE */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-gray-400">
            <tr className="border-b border-white/10">
              <th className="p-4 text-left">Description</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th className="text-right pr-4">Amount</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((t) => (
              <tr
                key={t.id}
                className="border-b border-white/5 hover:bg-white/5"
              >
                <td className="p-4">{t.desc}</td>

                <td>
                  <span className="px-2 py-1 bg-white/10 rounded-full text-xs">
                    {t.cat}
                  </span>
                </td>

                <td className="text-gray-400">{t.date}</td>

                <td>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      t.type === "income"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>

                <td
                  className={`text-right pr-4 font-semibold ${
                    t.type === "income"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}
                  {formatINR(t.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-[#0f172a] p-6 rounded-xl w-[350px] space-y-4">
            <h2 className="text-lg font-semibold">Add Transaction</h2>

            <input
              placeholder="Description"
              className="w-full p-2 bg-black/30 rounded"
              onChange={(e) =>
                setForm({ ...form, desc: e.target.value })
              }
            />

            <input
              placeholder="Category"
              className="w-full p-2 bg-black/30 rounded"
              onChange={(e) =>
                setForm({ ...form, cat: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Amount"
              className="w-full p-2 bg-black/30 rounded"
              onChange={(e) =>
                setForm({ ...form, amount: +e.target.value })
              }
            />

            <input
              type="date"
              className="w-full p-2 bg-black/30 rounded"
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <select
              className="w-full p-2 bg-black/30 rounded"
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <div className="flex justify-end gap-2">
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>

              <button
                onClick={() => {
                  addTransaction(form);
                  setShowModal(false);
                }}
                className="bg-yellow-500/20 px-3 py-1 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}