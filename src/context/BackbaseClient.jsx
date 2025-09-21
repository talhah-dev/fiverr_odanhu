import { createClient } from "@supabase/supabase-js";

const backbaseUrl = import.meta.env.VITE_BACKBASE_URL;
const backbaseKey = import.meta.env.VITE_BACKBASE_KEY;
const backbase = createClient(backbaseUrl, backbaseKey);

export default backbase;