import { useState } from "react";

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
}

function StatusBadge({ status }) {
  const normalized =
    status === "settlement" || status === "capture"
      ? "success"
      : status === "pending"
      ? "pending"
      : status === "cancel" || status === "expire" || status === "failure"
      ? "failed"
      : status;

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

export default function PaymentsTableSection({ data = [] }) {
  return (
    <div className="mt-6">

      {/* ===== DESKTOP TABLE ===== */}
      <div className="hidden md:block bg-white rounded-2xl shadow p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-gray-400 text-xs uppercase border-b">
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

                  <td className="py-4">
                    {item.created_at
                      ? new Date(item.created_at).toLocaleDateString("id-ID")
                      : "-"}
                  </td>

                  <td className="font-medium">
                    {item.order_id || "-"}
                  </td>

                  <td>{item.student_name || "-"}</td>

                  <td>{item.program || "-"}</td>

                  <td className="font-semibold">
                    {formatRupiah(item.gross_amount || 0)}
                  </td>

                  <td>
                    {renderMethod(item.payment_type)}
                  </td>

                  <td>
                    <StatusBadge status={item.transaction_status} />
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

      {/* ===== MOBILE CARD ===== */}
      <div className="md:hidden space-y-4">
        {Array.isArray(data) && data.length > 0 ? (
          data.map((item, index) => (
            <div
              key={item.id || index}
              className="bg-white rounded-2xl shadow p-5 space-y-3"
            >
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  {item.created_at
                    ? new Date(item.created_at).toLocaleDateString("id-ID")
                    : "-"}
                </p>
                <StatusBadge status={item.transaction_status} />
              </div>

              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {item.student_name}
                </p>
                <p className="text-sm text-gray-500">
                  {item.program}
                </p>
              </div>

              <div className="text-sm text-gray-600">
                <p>
                  Order: <span className="font-medium">{item.order_id}</span>
                </p>
                <p>
                  Method:{" "}
                  <span className="font-medium">
                    {renderMethod(item.payment_type)}
                  </span>
                </p>
              </div>

              <div className="pt-2 border-t">
                <p className="text-xl font-bold text-gray-900">
                  {formatRupiah(item.gross_amount || 0)}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-gray-400">
            No data available
          </div>
        )}
      </div>

    </div>
  );
}
