import SettingsRegistration from "../components/Settings/SettingsResgistration";
import SettingsAcademic from "../components/Settings/SettingsAcademic";
import SettingsPayment from "../components/Settings/SettingsPayment";
import SettingsCertificate from "../components/Settings/SettingsCertificate";

import HeroManager from "../components/Settings/HeroManager";
import ProgramManager from "../components/Settings/ProgramManager";

import { useLandingContent } from "../context/LandingContentContext";

export default function Settings() {
  const {
    programCore,
    setProgramCore,
    programExtra,
    setProgramExtra,
    programEkskul,
    setProgramEkskul,
  } = useLandingContent();

  return (
    <div className="space-y-12">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Platform Settings
        </h1>
        <p className="text-gray-500 mt-2">
          Configure system preferences and institutional controls.
        </p>
      </div>

      {/* ================= SYSTEM SETTINGS ================= */}
      <div className="space-y-8">
        <SettingsRegistration />
        <SettingsAcademic />
        <SettingsPayment />
        <SettingsCertificate />

      </div>

      {/* ================= LANDING PAGE CMS ================= */}
      <div className="pt-6 border-t border-gray-200 space-y-8">

        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            Landing Page Content Management
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage hero section and program content displayed on public website.
          </p>
        </div>

        {/* HERO SECTION */}
        <HeroManager />

        {/* PROGRAM INTI */}
        <ProgramManager
          title="Program Inti"
          programs={programCore}
          setPrograms={setProgramCore}
        />

        {/* PROGRAM TAMBAHAN */}
        <ProgramManager
          title="Program Tambahan"
          programs={programExtra}
          setPrograms={setProgramExtra}
        />

        {/* EKSTRAKURIKULER */}
        <ProgramManager
          title="Ekstrakurikuler"
          programs={programEkskul}
          setPrograms={setProgramEkskul}
        />

      </div>

    </div>
  );
}
