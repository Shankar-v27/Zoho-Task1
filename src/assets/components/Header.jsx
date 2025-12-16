import { Database } from "lucide-react";

export default function Header() {
  return (
    <div className="app-title mb-8">
      <h1 className="text-4xl font-bold flex items-center gap-3">
        <Database className="text-blue-400" />
        Thread-Safe Asset Management
      </h1>
      <p className="text-slate-400">In-memory high performance system</p>
    </div>
  );
}
