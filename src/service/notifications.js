import { supabase } from "../lib/supabase";

export const getNotifications = async () => {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) throw error;
  return data;
};

export const subscribeNotifications = (callback) => {
  return supabase
    .channel("notifications-channel")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "notifications" },
      (payload) => callback(payload.new)
    )
    .subscribe();
};
