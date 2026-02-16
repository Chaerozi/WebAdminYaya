import { createContext, useContext, useState } from "react";

const LandingContentContext = createContext(null);

export function LandingContentProvider({ children }) {
  const [hero, setHero] = useState({
    title: "Membangun Generasi Islami Sejak Dini",
    highlight: "Islami",
    image:
      "https://images.unsplash.com/photo-1607453998774-d533f65dac99",
  });

  const [programCore, setProgramCore] = useState([
    "Aqidah & Morality Learning",
    "Daily Prayers",
    "Short Surah (Juz 30)",
    "Dhuha & Hadits",
    "Asmaul Husna",
    "Sirah Nabawiyah",
    "Montessori Curriculum",
  ]);

  const [programExtra, setProgramExtra] = useState([
    "Reading & Writing",
    "Market Day",
    "Parenting",
    "Outdoor Learning",
    "Practical Life Skill",
  ]);

  const [programEkskul, setProgramEkskul] = useState([
    "Art",
    "English",
    "Arabic",
    "Drumband",
  ]);

  return (
    <LandingContentContext.Provider
      value={{
        hero,
        setHero,
        programCore,
        setProgramCore,
        programExtra,
        setProgramExtra,
        programEkskul,
        setProgramEkskul,
      }}
    >
      {children}
    </LandingContentContext.Provider>
  );
}

export const useLandingContent = () => {
  const context = useContext(LandingContentContext);
  if (!context) {
    throw new Error(
      "useLandingContent must be used inside LandingContentProvider"
    );
  }
  return context;
};
