import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://morbrsbpnlequekedtru.supabase.co';
const supabaseKey = 'sb_publishable_8ZkEvE8FAmexsYLQWPGCiA_pm0xP-vW';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
