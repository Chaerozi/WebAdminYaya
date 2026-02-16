import { supabase } from "../lib/supabase";

/* =========================
   LOGIN ADMIN
========================= */
export const loginAdmin = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("LOGIN ERROR:", error);
    throw error;
  }

  // cek role di tabel profiles
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("PROFILE ERROR:", profileError);
    throw new Error("Failed to fetch user role");
  }

  if (!profile || profile.role !== "admin") {
    await supabase.auth.signOut();
    throw new Error("Access denied. Admin only.");
  }

  return data;
};

/* =========================
   LOGOUT ADMIN
========================= */
export const logoutAdmin = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("LOGOUT ERROR:", error);
    throw error;
  }
};
