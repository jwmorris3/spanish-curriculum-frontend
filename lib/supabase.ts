import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vobvmixftcjwbqurublu.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvYnZtaXhmdGNqd2JxdXJ1Ymx1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NDA2NzksImV4cCI6MjA5MzIxNjY3OX0.AWUILKwxv9U2WGCmM6ipFa1XD4nvZRruH48wM3mMg00'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
