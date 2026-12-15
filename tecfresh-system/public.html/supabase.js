/* =========================================
   CONEXIÓN SUPABASE - TECFRESH
========================================= */

const SUPABASE_URL =
    "https://ardzgpxgunynuoeocxsj.supabase.co";

// Coloca aquí tu clave PUBLICABLE de Supabase.
const SUPABASE_KEY =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyZHpncHhndW55bnVvZW9jeHNqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyMzMwNTcsImV4cCI6MjA5NDgwOTA1N30.hOQfcifJ_esLqP3b6-sq8aqbJnES9UoDrDxh-vrvW5w";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Exponer cliente globalmente
window.supabaseClient = supabaseClient;

console.log("SUPABASE CONECTADO:", window.supabaseClient);