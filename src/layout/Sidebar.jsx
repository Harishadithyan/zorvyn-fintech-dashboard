import { useStore } from "../store/useStore";

export default function Sidebar() {
  const { activeSection, setSection } = useStore();

  return (
    <div className="w-64 p-4 border-r border-white/10 bg-white/5 backdrop-blur-xl">
      <h1 className="text-xl font-semibold mb-6 text-yellow-400">
        FinTrack
      </h1>

      {["dashboard", "transactions", "insights"].map((item) => (
        <div
          key={item}
          onClick={() => setSection(item)}
          className={`p-3 rounded-lg cursor-pointer capitalize ${
            activeSection === item
              ? "bg-yellow-500/20 text-yellow-400"
              : "text-gray-400 hover:bg-white/5"
          }`}
        >
          {item}
        </div>
      ))}
    </div>
  );
}