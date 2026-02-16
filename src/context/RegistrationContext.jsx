import { createContext, useContext, useState } from "react";

const RegistrationContext = createContext(null);

export function RegistrationProvider({ children }) {
  const currentYear = new Date().getFullYear();

  // ================= INITIAL YEARS =================
  const initialYears = [
    {
      id: currentYear - 1,
      label: `${currentYear - 1}/${currentYear}`,
      revenue: 0,
      isActive: false,
      registrationStatus: "CLOSED",
    },
    {
      id: currentYear,
      label: `${currentYear}/${currentYear + 1}`,
      revenue: 0,
      isActive: true,
      registrationStatus: "CLOSED",
    },
    {
      id: currentYear + 1,
      label: `${currentYear + 1}/${currentYear + 2}`,
      revenue: 0,
      isActive: false,
      registrationStatus: "CLOSED",
    },
  ];

  const [academicYears, setAcademicYears] = useState(initialYears);

  // ================= ACTIVE YEAR =================
  const activeYear = academicYears.find((y) => y.isActive);

  const registrationEnabled =
    activeYear?.registrationStatus === "OPEN";

  // ================= TOGGLE REGISTRATION =================
  const setRegistrationEnabled = (value) => {
    setAcademicYears((prev) =>
      prev.map((year) =>
        year.isActive
          ? {
              ...year,
              registrationStatus: value ? "OPEN" : "CLOSED",
            }
          : year
      )
    );
  };

  // ================= CHANGE ACTIVE YEAR =================
  const setActiveYear = (id) => {
    setAcademicYears((prev) =>
      prev.map((year) => ({
        ...year,
        isActive: year.id === id,
      }))
    );
  };

  // ================= ADD YEAR =================
  const addAcademicYear = (yearStart) => {
    setAcademicYears((prev) => {
      const exists = prev.some((y) => y.id === yearStart);
      if (exists) return prev;

      return [
        ...prev,
        {
          id: yearStart,
          label: `${yearStart}/${yearStart + 1}`,
          revenue: 0,
          isActive: false,
          registrationStatus: "CLOSED",
        },
      ];
    });
  };

  // ================= DELETE YEAR =================
  const deleteAcademicYear = (id) => {
    setAcademicYears((prev) => {
      const yearToDelete = prev.find((y) => y.id === id);
      if (!yearToDelete) return prev;

      const active = prev.find((y) => y.isActive);

      const isLocked = yearToDelete.id < active.id;
      const isActive = yearToDelete.isActive;
      const hasRevenue = yearToDelete.revenue > 0;

      // RULES
      if (isLocked || isActive || hasRevenue) {
        return prev;
      }

      return prev.filter((y) => y.id !== id);
    });
  };

  // ================= ADD REVENUE =================
  const addRevenue = (amount) => {
    setAcademicYears((prev) =>
      prev.map((year) =>
        year.isActive
          ? { ...year, revenue: year.revenue + amount }
          : year
      )
    );
  };

  return (
    <RegistrationContext.Provider
      value={{
        academicYears,
        activeYear,
        registrationEnabled,
        setRegistrationEnabled,
        setActiveYear,
        addAcademicYear,
        deleteAcademicYear,
        addRevenue,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
}

export const useRegistration = () => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error(
      "useRegistration must be used inside RegistrationProvider"
    );
  }
  return context;
};
