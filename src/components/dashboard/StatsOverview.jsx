export default function StatsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* Total Pendaftar */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <p className="text-sm text-gray-500">Total Pendaftar</p>
        <h2 className="text-3xl font-bold mt-2 text-gray-800">250</h2>
      </div>

      {/* Total Sudah Bayar */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <p className="text-sm text-gray-500">Total Sudah Bayar</p>
        <h2 className="text-3xl font-bold mt-2 text-green-600">180</h2>
      </div>

      {/* Total Pending */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <p className="text-sm text-gray-500">Total Pending</p>
        <h2 className="text-3xl font-bold mt-2 text-yellow-600">70</h2>
      </div>

    </div>
  );
}
