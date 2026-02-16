import { DollarSign, Clock, AlertCircle } from "lucide-react";
import { formatRupiah } from "../../utils/formatCurrency";

export default function PaymentStats({ data = [] }) {
  // ===== NORMALIZE STATUS MIDTRANS =====
  const isSuccess = (status) =>
    status === "settlement" || status === "capture" || status === "success";

  const isPending = (status) =>
    status === "pending";

  const isFailed = (status) =>
    status === "cancel" ||
    status === "expire" ||
    status === "failure" ||
    status === "failed";

  // ===== CALCULATE TOTALS =====
  const totalCollected = data
    .filter((item) => isSuccess(item.transaction_status))
    .reduce((sum, item) => sum + (item.gross_amount || 0), 0);

  const totalPending = data
    .filter((item) => isPending(item.transaction_status))
    .reduce((sum, item) => sum + (item.gross_amount || 0), 0);

  const totalFailed = data
    .filter((item) => isFailed(item.transaction_status))
    .length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {/* TOTAL COLLECTED */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
            <DollarSign className="text-green-600" size={26} />
          </div>
          <div>
            <p className="text-gray-500 text-sm sm:text-base">
              Total Collected
            </p>
            <p className="text-xs text-gray-400">
              Bulan Ini
            </p>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          {formatRupiah(totalCollected)}
        </h2>
      </div>

      {/* PENDING */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center">
            <Clock className="text-yellow-600" size={26} />
          </div>
          <div>
            <p className="text-gray-500 text-sm sm:text-base">
              Pending
            </p>
            <p className="text-xs text-gray-400">
              Menunggu Pembayaran
            </p>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          {formatRupiah(totalPending)}
        </h2>
      </div>

      {/* FAILED */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center">
            <AlertCircle className="text-red-600" size={26} />
          </div>
          <div>
            <p className="text-gray-500 text-sm sm:text-base">
              Gagal
            </p>
            <p className="text-xs text-gray-400">
              Transaksi Tidak Berhasil
            </p>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          {totalFailed}
        </h2>
      </div>

    </div>
  );
}
