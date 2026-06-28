const FilterBar = ({ filters, setFilters, statuses, priorities }) => {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={filters.status}
        onChange={(e) => setFilters({ status: e.target.value })}
        className="input w-auto"
      >
        <option value="">All Status</option>
        {statuses.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <select
        value={filters.priority}
        onChange={(e) => setFilters({ priority: e.target.value })}
        className="input w-auto"
      >
        <option value="">All Priority</option>
        {priorities.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>
      <select
        value={filters.sort}
        onChange={(e) => setFilters({ sort: e.target.value })}
        className="input w-auto"
      >
        <option value="-createdAt">Newest First</option>
        <option value="createdAt">Oldest First</option>
        <option value="-dueDate">Due Date (Newest)</option>
        <option value="dueDate">Due Date (Oldest)</option>
        <option value="-priority">Priority (High to Low)</option>
      </select>
    </div>
  );
};

export default FilterBar;
