import "./index.css"
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import { useStore } from "./store/useStore";

export default function App() {
  const { activeSection } = useStore();

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#020617] to-[#0f172a] text-white">
      <Sidebar />

      <div className="flex-1">
        <Header />

        <div className="p-6">
          {activeSection === "dashboard" && <Dashboard />}
          {activeSection === "transactions" && <Transactions />}
          {activeSection === "insights" && <Insights />}
        </div>
      </div>
    </div>
  );
}