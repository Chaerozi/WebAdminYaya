import { supabase } from "../lib/supabase";

export const getWeeklyStats = async () => {
  const { data, error } = await supabase
    .from("registrations")
    .select("created_at");

  if (error) throw error;

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const counts = Array(7).fill(0);

  data.forEach((d) => {
    const day = new Date(d.created_at).getDay();
    counts[day === 0 ? 6 : day - 1]++;
  });

  return days.map((day, i) => ({
    day,
    value: counts[i],
  }));
};
