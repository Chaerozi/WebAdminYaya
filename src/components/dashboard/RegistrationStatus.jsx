import { ShieldCheck } from "lucide-react";
import { useRegistration } from "../../context/RegistrationContext";

export default function RegistrationStatus() {

  const { registrationEnabled } = useRegistration();

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 p-5 sm:p-6">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">

          <div
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center
              ${registrationEnabled ? "bg-green-100" : "bg-red-100"}
            `}
          >
            <ShieldCheck
              className={registrationEnabled ? "text-green-600" : "text-red-600"}
              size={22}
            />
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">
              Registration Status
            </h2>

            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Registration is currently{" "}
              <span
                className={
                  registrationEnabled
                    ? "text-green-600 font-semibold"
                    : "text-red-600 font-semibold"
                }
              >
                {registrationEnabled ? "OPEN" : "CLOSED"}
              </span>
            </p>
          </div>

        </div>

        {/* RIGHT BADGE */}
        <span
          className={`self-start sm:self-auto px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold ${
            registrationEnabled
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {registrationEnabled ? "OPEN" : "CLOSED"}
        </span>

      </div>
    </div>
  );
}
