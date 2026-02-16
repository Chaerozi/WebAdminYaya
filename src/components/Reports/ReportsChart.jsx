import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

export default function ReportsChart({ data = [] }) {

  // GROUP BY PROGRAM
  const chartData = data.reduce((acc, curr) => {

    const existing = acc.find(
      (item) => item.program === curr.program
    );

    if (existing) {
      if (curr.status === "success") {
        existing.revenue += curr.amount;
      }
      existing.students += 1;
    } else {
      acc.push({
        program: curr.program,
        revenue: curr.status === "success" ? curr.amount : 0,
        students: 1,
      });
    }

    return acc;
  }, []);

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="font-semibold mb-4">
        Enrollment & Revenue per Program
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="program" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar
            dataKey="students"
            fill="#93C5FD"
            name="Total Students"
            radius={[8, 8, 0, 0]}
          />

          <Bar
            dataKey="revenue"
            fill="#EAB308"
            name="Revenue"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
