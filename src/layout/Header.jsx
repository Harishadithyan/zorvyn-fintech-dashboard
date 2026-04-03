import { useStore } from "../store/useStore";

export default function Header() {
  const { role, setRole } = useStore();

  return (
    <div className="flex justify-between p-4 border-b border-white/10">
      <h2 className="text-lg font-semibold">Dashboard</h2>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="bg-[#0f172a] border border-gray-700 px-3 py-1 rounded"
      >
        <option value="admin">Admin</option>
        <option value="viewer">Viewer</option>
      </select>
    </div>
  );
}