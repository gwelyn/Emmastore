
document.addEventListener("DOMContentLoaded", () => {
    const client = window.supabaseClient;

    if (!client) {
        alert("Erro: não foi possível conectar ao Supabase.");
        console.error("supabaseClient não encontrado.");
        return;
    }

    // LOGIN
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;
            const button = loginForm.querySelector('[type="submit"]');

            button.disabled = true;
            button.textContent = "Entrando...";

            try {
                const { data, error } = await client.auth.signInWithPassword({
                    email,
                    password
                });

                if (error) throw error;

                const user = data.user;
                const metadata = user.app_metadata || {};

                const isOwner =
                    metadata.is_owner === true ||
                    metadata.role === "owner";

                window.location.href = isOwner
                    ? "admin/index.html"
                    : "aluno/dashboard.html";

            } catch (error) {
                alert("Não foi possível entrar: " + error.message);
                button.disabled = false;
                button.textContent = "Entrar na minha conta ↗";
            }
        });
    }

    // CADASTRO
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;
            const confirmation =
                document.getElementById("confirmPassword").value;

            const button = registerForm.querySelector('[type="submit"]');

            if (password !== confirmation) {
                alert("As senhas não são iguais.");
                return;
            }

            button.disabled = true;
            button.textContent = "Criando conta...";

            try {
                const { error } = await client.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: name
                        },
                        emailRedirectTo: window.location.origin + "/login.html"
                    }
                });

                if (error) throw error;

                alert("Cadastro realizado! Verifique seu e-mail para confirmar a conta.");

                window.location.href = "login.html";

            } catch (error) {
                alert("Erro ao criar conta: " + error.message);
                button.disabled = false;
                button.textContent = "Criar minha conta ↗";
            }
        });
    }

    // RECUPERAÇÃO DE SENHA
    const forgotPassword = document.getElementById("forgotPassword");

    if (forgotPassword) {
        forgotPassword.addEventListener("click", async (event) => {
            event.preventDefault();

            const email = document.getElementById("email").value.trim();

            if (!email) {
                alert("Digite seu e-mail primeiro.");
                return;
            }

            try {
                const { error } = await client.auth.resetPasswordForEmail(
                    email,
                    {
                        redirectTo: window.location.origin + "/login.html"
                    }
                );

                if (error) throw error;

                alert("Se o e-mail estiver cadastrado, você receberá as instruções de recuperação.");

            } catch (error) {
                alert("Não foi possível recuperar a senha: " + error.message);
            }
        });
    }

    // MOSTRAR / OCULTAR SENHA
    document.querySelectorAll(".password-toggle").forEach((button) => {
        button.addEventListener("click", () => {
            const targetId = button.dataset.target || "password";
            const input = document.getElementById(targetId);

            if (!input) return;

            input.type = input.type === "password" ? "text" : "password";
        });
    });

    console.log("Emma Store Auth carregado!");
});
