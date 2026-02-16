export default function StudentsStats({ students }) {
  const totalStudents = students.length;

  const kindergartenA = students.filter(
    (s) => s.program === "Kindergarten A"
  ).length;

  const kindergartenB = students.filter(
    (s) => s.program === "Kindergarten B"
  ).length;

  const playgroup = students.filter(
    (s) => s.program === "Playgroup"
  ).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

      <StatCard
        title="TOTAL STUDENTS"
        value={totalStudents}
      />

      <StatCard
        title="KINDERGARTEN A"
        value={kindergartenA}
        highlight="text-yellow-600"
      />

      <StatCard
        title="KINDERGARTEN B"
        value={kindergartenB}
        highlight="text-blue-600"
      />

      <StatCard
        title="PLAYGROUP"
        value={playgroup}
        highlight="text-green-600"
      />

    </div>
  );
}

function StatCard({ title, value, highlight }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100">

      <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
        {title}
      </p>

      <h2 className={`text-3xl font-bold mt-3 ${highlight || "text-gray-900"}`}>
        {value}
      </h2>

    </div>
  );
}
