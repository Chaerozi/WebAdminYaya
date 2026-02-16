import { useState } from "react";
import { CreditCard } from "lucide-react";

export default function SettingsPayment() {
  const [mode, setMode] = useState("sandbox");
  const [expiry, setExpiry] = useState(24);
  const [clientKey, setClientKey] = useState("");
  const [serverKey, setServerKey] = useState("");

  const handleSave = () => {
    const payload = {
      mode,
      expiry,
      clientKey,
      serverKey,
    };

    console.log("Payment Config:", payload);

    // nanti kirim ke backend
    // fetch("/api/settings/payment", { method: "POST", body: JSON.stringify(payload) })
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-8">

      {/* HEADER */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center">
          <CreditCard className="text-yellow-600" />
        </div>

        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Payment Settings
          </h2>
          <p className="text-sm text-gray-500">
            Configure Midtrans payment behavior.
          </p>
        </div>
      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* MODE */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">
            Environment Mode
          </label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none"
          >
            <option value="production">Production</option>
            <option value="sandbox">Sandbox</option>
          </select>
        </div>

        {/* EXPIRY */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">
            Invoice Expiry (hours)
          </label>
          <input
            type="number"
            value={expiry}
            onChange={(e) => setExpiry(Number(e.target.value))}
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none"
          />
        </div>

        {/* CLIENT KEY */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-gray-600">
            Midtrans Client Key
          </label>
          <input
            type="text"
            value={clientKey}
            onChange={(e) => setClientKey(e.target.value)}
            placeholder="SB-Mid-client-xxxxx"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none"
          />
        </div>

        {/* SERVER KEY */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-gray-600">
            Midtrans Server Key
          </label>
          <input
            type="password"
            value={serverKey}
            onChange={(e) => setServerKey(e.target.value)}
            placeholder="SB-Mid-server-xxxxx"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none"
          />
        </div>

      </div>

      {/* SAVE BUTTON */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-3 bg-yellow-500 text-white rounded-xl hover:bg-yellow-600 transition font-medium"
        >
          Save Settings
        </button>
      </div>

    </div>
  );
}
