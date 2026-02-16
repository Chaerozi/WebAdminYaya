function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
}

function renderMethod(method) {
  if (!method) return "-";

  const formatted =
    method === "gopay"
      ? "GoPay"
      : method === "bca"
      ? "Bank BCA"
      : method === "mandiri_va"
      ? "Mandiri VA"
      : method;

  return (
    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
      {formatted}
    </span>
  );
}

function renderStatus(status) {
  const map = {
    settlement: "success",
    capture: "success",
    pending: "pending",
    cancel: "failed",
    expire: "failed",
    failure: "failed",
  };

  const normalized = map[status] || status;

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        normalized === "success"
          ? "bg-green-100 text-green-600"
          : normalized === "pending"
          ? "bg-yellow-100 text-yellow-600"
          : normalized === "failed"
          ? "bg-red-100 text-red-600"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {normalized || "-"}
    </span>
  );
}

export default function ReportsTable({ data = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-gray-400 uppercase text-xs border-b">
          <tr>
            <th className="py-3 text-left">Date</th>
            <th>Order ID</th>
            <th>Student</th>
            <th>Program</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {Array.isArray(data) && data.length > 0 ? (
            data.map((item, index) => (
              <tr key={item.id || index} className="border-b hover:bg-gray-50">

                {/* DATE */}
                <td className="py-4">
                  {item.created_at
                    ? new Date(item.created_at).toLocaleDateString("id-ID")
                    : item.date || "-"}
                </td>

                {/* ORDER ID */}
                <td className="font-medium">
                  {item.order_id || item.orderId || "-"}
                </td>

                {/* STUDENT */}
                <td>{item.student_name || item.student || "-"}</td>

                {/* PROGRAM */}
                <td>{item.program || "-"}</td>

                {/* AMOUNT */}
                <td className="font-semibold">
                  {formatRupiah(item.gross_amount || item.amount || 0)}
                </td>

                {/* METHOD */}
                <td>
                  {renderMethod(item.payment_type || item.method)}
                </td>

                {/* STATUS */}
                <td>
                  {renderStatus(item.transaction_status || item.status)}
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center py-6 text-gray-400">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
