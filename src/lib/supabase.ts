import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// We use the Service Role Key on the server-side to bypass Row Level Security for administration actions
export const supabase = createClient(supabaseUrl, supabaseServiceRoleKey)
