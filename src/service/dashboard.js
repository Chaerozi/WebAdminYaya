import { supabase } from "../lib/supabase";

export const getDashboardStats = async () => {
  const { data, error } = await supabase
    .from("registrations")
    .select("status, created_at");

  if (error) {
    console.error(error);
    return {
      total: 0,
      paid: 0,
      pending: 0,
      today: 0,
    };
  }

  const todayUTC = new Date().toISOString().slice(0, 10);

  const total = data.length;

  const paid = data.filter(
    (r) => r.status === "paid"
  ).length;

  const today = data.filter(
    (r) => r.created_at.slice(0, 10) === todayUTC
  ).length;

  return {
    total,
    paid,
    pending: total - paid,
    today,
  };
};
