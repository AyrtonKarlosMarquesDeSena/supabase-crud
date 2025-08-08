import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://mrhzkqmzaazpzdfxkwuj.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1yaHprcW16YWF6cHpkZnhrd3VqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1OTMwMDcsImV4cCI6MjA3MDE2OTAwN30.KyxC-yhjxtUlcBVtDOdt8-ZrUdh67ArDseev53rfxH0";

export const supabase = createClient(supabaseUrl, supabaseKey);
