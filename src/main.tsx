import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { supabase } from "@/integrations/supabase/client";

// Sync Supabase user to local profiles DB on sign-in
supabase.auth.onAuthStateChange(async (event, session) => {
  if ((event === "SIGNED_IN" || event === "USER_UPDATED") && session?.user) {
    const user = session.user;
    fetch("/api/profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: user.id,
        email: user.email,
        full_name: user.user_metadata?.full_name || user.email?.split("@")[0] || "",
      }),
    }).catch(console.error);
  }
});

createRoot(document.getElementById("root")!).render(<App />);
