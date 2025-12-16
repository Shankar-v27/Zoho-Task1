export default function SearchFilters({
  departments,
  selectedDept,
  setSelectedDept,
  selectedGroup,
  setSelectedGroup,
  searchText,
  setSearchText,
  startDate,
  setStartDate,
  endDate,
  setEndDate
}) {
  const groups = ["Laptop", "Desktop", "Monitor", "Server", "Printer"];

  return (
    <div className="filters grid grid-cols-3 gap-4 mb-6">
      <select value={selectedDept} onChange={e => setSelectedDept(e.target.value)}>
        <option value="">All Departments</option>
        {departments.map(d => (
          <option key={d.id} value={d.name}>{d.name}</option>
        ))}
      </select>

      <select value={selectedGroup} onChange={e => setSelectedGroup(e.target.value)}>
        <option value="">All Groups</option>
        {groups.map(g => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <input
        placeholder="Search..."
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
      />

      <input
        type="date"
        value={startDate}
        onChange={e => setStartDate(e.target.value)}
      />

      <input
        type="date"
        value={endDate}
        onChange={e => setEndDate(e.target.value)}
      />
    </div>
  );
}
