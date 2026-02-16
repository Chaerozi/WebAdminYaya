export default function ReportsFilters({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow flex gap-6">

      <div>
        <label className="text-sm text-gray-500">Start Date</label>
        <input
          type="date"
          className="block mt-1 p-2 border rounded-lg"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm text-gray-500">End Date</label>
        <input
          type="date"
          className="block mt-1 p-2 border rounded-lg"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

    </div>
  );
}
