function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
}

export default function ReportsStats({ data = [] }) {

  const isSuccess = (status) =>
    status === "settlement" ||
    status === "capture" ||
    status === "success";

  const isPending = (status) =>
    status === "pending";

  // ===== HITUNG TOTAL REVENUE =====
  const revenue = data
    .filter((item) => isSuccess(item.transaction_status))
    .reduce((sum, item) => sum + (item.gross_amount || 0), 0);

  // ===== HITUNG TOTAL ENROLLMENT (SEMUA TRANSAKSI) =====
  const enrollment = data.length;

  // ===== HITUNG TOTAL PENDING =====
  const pending = data.filter((item) =>
    isPending(item.transaction_status)
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <Card title="Total Revenue">
        {formatRupiah(revenue)}
      </Card>

      <Card title="Total Enrollment">
        {enrollment}
      </Card>

      <Card title="Pending Payments">
        {pending}
      </Card>

    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
      <p className="text-sm text-gray-400">{title}</p>
      <h2 className="text-2xl font-bold mt-2 text-gray-900">
        {children}
      </h2>
    </div>
  );
}
