
/* =================================
   EMMA STORE — SUPABASE
================================= */

const SUPABASE_URL = "https://nztwxrodmfloihhfppwq.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_8gF5Xn3quW3jnr7peGjVCQ_ONyTHymP";

if (!window.supabase) {
    console.error("Biblioteca Supabase não foi carregada.");
} else {
    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );

    console.log("Emma Store conectada ao Supabase! ✦");
}
