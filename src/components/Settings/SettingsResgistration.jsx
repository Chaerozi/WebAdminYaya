import { useRegistration } from "../../context/RegistrationContext";

export default function SettingsRegistration() {
  const { registrationEnabled, setRegistrationEnabled } = useRegistration();

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

        {/* LEFT SIDE */}
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
            Registration Control
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Toggle global registration system
          </p>

          {/* STATUS BADGE */}
          <div className="mt-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                registrationEnabled
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {registrationEnabled ? "OPEN" : "CLOSED"}
            </span>
          </div>
        </div>

        {/* TOGGLE SWITCH */}
        <button
          onClick={() => setRegistrationEnabled(!registrationEnabled)}
          className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
            registrationEnabled ? "bg-yellow-500" : "bg-gray-300"
          }`}
        >
          <div
            className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ${
              registrationEnabled ? "left-8" : "left-1"
            }`}
          />
        </button>

      </div>
    </div>
  );
}
