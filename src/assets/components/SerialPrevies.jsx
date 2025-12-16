export default function SerialPreview({ dept, group }) {
  const serial = dept && group ? `${group}-${dept}-XXXX` : "Select Group & Dept";

  return (
    <div className="p-4 mb-6 bg-slate-800 rounded">
      <h3 className="text-sm text-slate-400">Dynamic Serial</h3>
      <div className="text-xl font-mono">{serial}</div>
    </div>
  );
}
