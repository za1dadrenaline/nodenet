import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Example usage in your contact form handler:
//
// const { error } = await supabase.from('leads').insert({
//   name: formData.name,
//   phone: formData.phone,
//   email: formData.email,
//   project_details: formData.projectDetails,
// })
