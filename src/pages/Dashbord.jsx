import RegistrationStatus from "../components/dashboard/RegistrationStatus";
import StatsOverview from "../components/dashboard/StatsOverview";
import DashboardBottom from "../components/dashboard/DashboardBottom";
import DashboardFooterSection from "../components/dashboard/DashboardFooterSection";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <RegistrationStatus />
      <StatsOverview />
      <DashboardBottom />
      <DashboardFooterSection />
    </div>
  );
}
