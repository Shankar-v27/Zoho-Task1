import { useMemo, useState, useEffect } from "react";
import "./App.css";
import DataManagerProxy from "./data/DataManagerProxy";
import useDebounce from "./hooks/useDebounce";

import Header from "./assets/components/Header";
// import ConceptCards from "./assets/components/ConceptCards";
import SerialPreview from "./assets/components/SerialPreview";
import SearchFilters from "./assets/components/SearchFilters";
import AssetTable from "./assets/components/AssetTable";
import PerformanceNotes from "./assets/components/PerformanceNotes";

export default function App() {
  const dm = useMemo(() => DataManagerProxy.getInstance(), []);
  const [dept, setDept] = useState("");
  const [group, setGroup] = useState("");
  const [text, setText] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [assets, setAssets] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const debounced = useDebounce(text, 300);

  // load departments once
  useEffect(() => {
    let mounted = true;
    dm.getDepartments().then(d => { if (mounted) setDepartments(d); }).catch(() => {});
    return () => { mounted = false; };
  }, [dm]);

  // perform search when filters change
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    dm.search({ department: dept, assetGroup: group, searchText: debounced, startDate, endDate })
      .then(res => { if (mounted) setAssets(res); })
      .catch(() => { if (mounted) setAssets([]); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [dm, dept, group, debounced, startDate, endDate]);

  return (
    <div className="p-6 text-white bg-slate-900 min-h-screen">
      <Header />
      <SerialPreview dept={dept} group={group} />
      <SearchFilters
        departments={departments}
        selectedDept={dept}
        setSelectedDept={setDept}
        selectedGroup={group}
        setSelectedGroup={setGroup}
        searchText={text}
        setSearchText={setText}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
      />
      {loading ? <div className="mt-4">Loading…</div> : <AssetTable assets={assets} />}
      <PerformanceNotes />
    </div>
  );
}
