import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://chhebfmnpljjsdgxgoqf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNoaGViZm1ucGxqanNkZ3hnb3FmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyOTIxODEsImV4cCI6MjA4ODg2ODE4MX0.osCpKO3QtXVo3ZADhzi59quOm7dCrc9pTk31p8bL1uI'
export const supabase = createClient(supabaseUrl, supabaseKey)