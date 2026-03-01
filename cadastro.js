document.getElementById("registroForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const dataNascimento = document.getElementById("dataNascimento").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const message = document.getElementById("message");

    try {
        const response = await fetch("http://localhost:8080/usuario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome: nome,
                dataNascimento: dataNascimento,
                email: email,
                senha: senha
            })
        });

        if (response.ok) {
            message.style.color = "green";
            message.innerText = "Usuário cadastrado com sucesso!";
            
            setTimeout(() => {
                window.location.href = "index.html";
            }, 2000);
        } else {
            const erro = await response.text();
            message.style.color = "red";
            message.innerText = erro || "Erro ao cadastrar.";
        }

    } catch (error) {
        message.style.color = "red";
        message.innerText = "Erro ao conectar com o servidor.";
    }
});