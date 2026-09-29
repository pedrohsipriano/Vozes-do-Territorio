import { createClient } from '@supabase/supabase-js'

// Credenciais lidas do arquivo .env.local (veja .env.example e o README)
const url = import.meta.env.VITE_SUPABASE_URL
const chave = import.meta.env.VITE_SUPABASE_ANON_KEY

// Cliente do Supabase; fica "null" quando o projeto ainda não foi configurado,
// e nesse caso o site usa o modo de teste (dados salvos só no navegador)
export const supabase = url && chave ? createClient(url, chave) : null
