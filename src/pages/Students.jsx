import { useState } from "react";
import StudentsHeader from "../components/Students/StudentsHeader";
import StudentsStats from "../components/Students/StudentsStats";
import StudentsTable from "../components/Students/StudentsTable";

export default function Students() {

  const [students] = useState([
    {
      id: 1,
      name: "Aisha Zahra",
      parent: "Bapak Ahmad",
      program: "Kindergarten A",
    },
    {
      id: 2,
      name: "Muhammad Ali",
      parent: "Ibu Siti",
      program: "Playgroup",
    },
    {
      id: 3,
      name: "Fatima Azzahra",
      parent: "Bapak Yusuf",
      program: "Kindergarten B",
    },
  ]);

  return (
    <div className="space-y-6">
      <StudentsHeader />

      {/* Kirim students ke Stats */}
      <StudentsStats students={students} />

      {/* Kirim students ke Table */}
      <StudentsTable students={students} />
    </div>
  );
}
