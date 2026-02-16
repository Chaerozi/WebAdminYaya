import { useState } from "react";
import ProgramsHeader from "../components/Programs/ProgramsHeader";
import ProgramsTableSection from "../components/Programs/ProgramsTableSection";

export default function Programs() {
  const [programs, setPrograms] = useState([
    {
      id: 1,
      name: "Playgroup",
      description: "Usia 3-4 Tahun",
      age: "3-4 Tahun",
      price: 1500000,
      quota: 20,
      status: "Active",
    },
    {
      id: 2,
      name: "Kindergarten A",
      description: "Usia 4-5 Tahun",
      age: "4-5 Tahun",
      price: 1800000,
      quota: 25,
      status: "Active",
    },
    {
      id: 3,
      name: "Kindergarten B",
      description: "Usia 5-6 Tahun",
      age: "5-6 Tahun",
      price: 2000000,
      quota: 30,
      status: "Active",
    },
  ]);

  const handleAddProgram = (newProgram) => {
    setPrograms([...programs, newProgram]);
  };

  return (
    <div className="space-y-6">
      <ProgramsHeader
        programs={programs}
        onAddProgram={handleAddProgram}
      />

      <ProgramsTableSection
        programs={programs}
        setPrograms={setPrograms}
      />
    </div>
  );
}
