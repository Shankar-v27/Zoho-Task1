import { useEffect, useMemo, useState } from "react";

export default function AssetTable({ assets }) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);

  // reset to first page when assets or pageSize changes
  useEffect(() => setPage(1), [assets, pageSize]);

  const total = assets.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const visible = useMemo(() => {
    const start = (page - 1) * pageSize;
    return assets.slice(start, start + pageSize);
  }, [assets, page, pageSize]);

  const pageNumbers = useMemo(() => {
    const nums = [];
    const radius = 2;
    const start = Math.max(1, page - radius);
    const end = Math.min(totalPages, page + radius);
    for (let i = start; i <= end; i++) nums.push(i);
    return nums;
  }, [page, totalPages]);

  return (
    <div>
      <div className="mb-2 text-sm text-slate-300">
        Showing {Math.min(total, (page - 1) * pageSize + 1)}-
        {Math.min(total, page * pageSize)} of {total} items
      </div>

      <table className="assets-table w-full text-sm">
        <thead>
          <tr>
            <th>SN</th>
            <th>Name</th>
            <th>Dept</th>
            <th>Group</th>
            <th>Purchased</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((a) => (
            <tr key={a.id}>
              <td>{a.serialNumber}</td>
              <td>{a.name}</td>
              <td>{a.department}</td>
              <td>{a.assetGroup}</td>
              <td>{a.purchaseDate}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-3 flex items-center gap-2">
        <button onClick={() => setPage(1)} disabled={page === 1}>
          First
        </button>
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>

        {pageNumbers.map(n => (
          <button
            key={n}
            onClick={() => setPage(n)}
            aria-current={n === page}
            style={{ fontWeight: n === page ? "700" : "400" }}
          >
            {n}
          </button>
        ))}

        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
          Next
        </button>
        <button onClick={() => setPage(totalPages)} disabled={page === totalPages}>
          Last
        </button>

        <div className="ml-auto flex items-center gap-2">
          <label className="text-sm text-slate-300">Page size</label>
          <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))}>
            {[10, 25, 50, 100].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
