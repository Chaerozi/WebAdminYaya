import { useState, useEffect, useRef } from "react";
import { Users, CreditCard, AlertCircle } from "lucide-react";

export default function DashboardBottom() {
  const [filter, setFilter] = useState("6m");
  const scrollRef = useRef(null);

  /* ================= AUTO SCROLL ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop += 1;
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  const activities = [
    {
      icon: <Users size={18} />,
      bg: "bg-yellow-100",
      text: "New student registered for Kindergarten A",
      time: "2 minutes ago",
    },
    {
      icon: <CreditCard size={18} />,
      bg: "bg-green-100",
      text: "Tuition payment completed via Bank BCA",
      time: "15 minutes ago",
    },
    {
      icon: <AlertCircle size={18} />,
      bg: "bg-red-100",
      text: "Payment failed for Order #ORD-1003",
      time: "1 hour ago",
    },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

      {/* ================= LEFT - REGISTRATION TRENDS ================= */}
      <div className="xl:col-span-2 bg-white rounded-3xl shadow-lg p-8 border border-gray-100">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Registration Trends
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Enrollment statistics overview
            </p>
          </div>

          {/* FILTER */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-100 px-4 py-2 rounded-full text-sm outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="6m">Last 6 Months</option>
            <option value="1y">This Year</option>
          </select>

        </div>

        {/* CHART */}
        <div className="flex items-end justify-between h-64 mt-10">

          {[35, 55, 40, 75, 60, 68].map((value, index) => (
            <div key={index} className="flex flex-col items-center gap-4">

              <div className="relative w-14 bg-gray-100 rounded-2xl h-56 flex items-end overflow-hidden">
                <div
                  className="w-full bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-2xl transition-all duration-700"
                  style={{ height: `${value}%` }}
                ></div>
              </div>

              <span className="text-xs font-medium text-gray-400">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][index]}
              </span>

            </div>
          ))}

        </div>

      </div>

      {/* ================= RIGHT - RECENT ACTIVITIES ================= */}
      <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Recent Activities
          </h2>
        </div>

        {/* AUTO SCROLL CONTAINER */}
        <div
          ref={scrollRef}
          className="h-72 overflow-hidden space-y-8"
        >
          {[...activities, ...activities].map((item, index) => (
            <Activity key={index} {...item} />
          ))}
        </div>

      </div>
    </div>
  );
}

/* ================= ACTIVITY ITEM ================= */

function Activity({ icon, bg, text, time }) {
  return (
    <div className="flex items-start gap-4">

      <div className={`w-11 h-11 rounded-full flex items-center justify-center ${bg}`}>
        {icon}
      </div>

      <div>
        <p className="text-sm font-medium text-gray-800 leading-snug">
          {text}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          {time}
        </p>
      </div>

    </div>
  );
}
