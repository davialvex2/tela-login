document.getElementById("loginForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const message = document.getElementById("message");

    try {
        const response = await fetch("http://localhost:8080/usuario/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                senha: senha
            })
        });

        if (response.ok) {
            const data = await response.json();
            message.style.color = "green";
            message.innerText = "Login realizado com sucesso!";

            
            // Salvar token se existir
            localStorage.setItem("token", data.token.trim());
            localStorage.setItem("idUsuario", data.idUsuario);
            const idd = localStorage.getItem("idUsuario");
            
            

            // Redirecionar para outra página
            window.location.href = "inicio.html";
        } else {
            message.style.color = "red";
            message.innerText = "Email ou senha inválidos.";
        }

    } catch (error) {
        message.style.color = "red";
        message.innerText = "Erro ao conectar com o servidor.";
    }
});