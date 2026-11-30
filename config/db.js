import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

// Credenciais
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// Criando o cliente
const supabase = createClient(supabaseUrl, supabaseKey);

// Exportando o cliente
export default supabase;