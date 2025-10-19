import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ddaueibbmqqxjzdgxbvg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkYXVlaWJibXFxeGp6ZGd4YnZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzNzc2MzEsImV4cCI6MjA3NTk1MzYzMX0.wOPKUcYj3aQHHc86Gku85Amc9Zc0Te870KvWGysvaSE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
