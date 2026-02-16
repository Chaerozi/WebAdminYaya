import { Download, RefreshCw } from "lucide-react";

export default function PaymentsHeaderSection() {
  return (
    <div className="space-y-6">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Payments
          </h1>
          <p className="text-gray-500 mt-1">
            Monitor all transactions processed via payment gateway.
          </p>
        </div>

        <div className="flex gap-4">

          {/* REFRESH STATUS */}
          <button className="flex items-center gap-2 px-5 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition">
            <RefreshCw size={18} />
            Refresh Status
          </button>

          {/* EXPORT CSV */}
          <button className="flex items-center gap-2 px-6 py-2 rounded-xl bg-yellow-500 text-white hover:bg-yellow-600 transition shadow">
            <Download size={18} />
            Export Report
          </button>

        </div>

      </div>

    </div>
  );
}
