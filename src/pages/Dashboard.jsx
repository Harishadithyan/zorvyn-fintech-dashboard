import { useStore } from "../store/useStore";
import Charts from "../components/Charts";
import { formatINR } from "../utils/format";

export default function Dashboard() {
  const { transactions } = useStore();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div>
      {/* CARDS */}
      <div className="grid md:grid-cols-4 gap-5 mb-6">
        <Stat label="Balance" value={balance} color="text-yellow-400" />
        <Stat label="Income" value={income} color="text-green-400" />
        <Stat label="Expenses" value={expense} color="text-red-400" />
        <Stat label="Transactions" value={transactions.length} />
      </div>

      {/* CHARTS */}
      <Charts />

      {/* RECENT TRANSACTIONS */}
      <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-5">
        <h3 className="mb-4 font-medium">Recent Transactions</h3>

        <table className="w-full text-sm">
          <tbody>
            {transactions.slice(0, 5).map((t) => (
              <tr
                key={t.id}
                className="border-b border-white/5 hover:bg-white/5"
              >
                <td className="py-3">{t.desc}</td>

                <td>
                  <span className="px-2 py-1 text-xs bg-white/10 rounded-full">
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

                {/* ₹ + COLOR */}
                <td
                  className={`text-right ${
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
    </div>
  );
}

// Stat Card
function Stat({ label, value, color }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:scale-[1.02] transition">
      <p className="text-gray-400 text-sm">{label}</p>
      <h2 className={`text-2xl font-semibold mt-2 ${color}`}>
        {typeof value === "number" ? formatINR(value) : value}
      </h2>
    </div>
  );
}