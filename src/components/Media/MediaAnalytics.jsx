import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MediaAnalytics({ media = [] }) {

  const data = [
    {
      name: "Playgroup",
      value: media.filter((m) => m.category === "Playgroup").length,
    },
    {
      name: "Kindergarten A",
      value: media.filter((m) => m.category === "Kindergarten A").length,
    },
    {
      name: "Kindergarten B",
      value: media.filter((m) => m.category === "Kindergarten B").length,
    },
  ];

  const COLORS = ["#EAB308", "#22C55E", "#6366F1"];

  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow border border-gray-100">
      
      <h3 className="font-semibold text-base sm:text-lg mb-4">
        Media Distribution
      </h3>

      {/* CHART */}
      <div className="w-full h-56 sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius="70%"
              innerRadius="40%"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* LEGEND */}
      <div className="mt-4 space-y-2 text-sm">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              />
              <span className="text-gray-600">{item.name}</span>
            </div>
            <span className="font-medium text-gray-800">
              {item.value}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
