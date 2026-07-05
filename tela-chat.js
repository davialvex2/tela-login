    
    
const codigo = localStorage.getItem("codigoSala");
document.getElementById("codigoSala").textContent = codigo;    
const token = localStorage.getItem('token');
const sala = localStorage.getItem("salaAtual");

    if (!token) {
        window.location.href = 'login.html';
    }

   
   function conectarWebSocket() {

    const token = localStorage.getItem("token");

    const socket = new SockJS("http://localhost:8080/chat");

    stompClient = Stomp.over(socket);

    stompClient.connect({
        Authorization: token
    }, 
    function () {

        console.log("✅ Conectado");

        stompClient.subscribe(`/topico/chat.enviar/${sala}`, function (msg) {

            const mensagemResponse = JSON.parse(msg.body);
            const usuarioLogadoId = localStorage.getItem("idUsuario");
            const tipoMensagem =
            mensagemResponse.idUsuario == usuarioLogadoId
            ? "sent"
            : "received";

            adicionarMensagem(
            mensagemResponse.nomeUsuario,
            mensagemResponse.mensagem,
            mensagemResponse.timeStamp,
            tipoMensagem
            );
        });
    });
}

    async function carregarMensagens() {

    const response = await fetch(
        `http://localhost:8080/sala/${sala}`,
        {
            headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                },
        }
    );

    const mensagens = await response.json();

    mensagens.forEach(mensagem => {
        const usuarioLogadoId = localStorage.getItem("idUsuario");
        const tipoMensagem =
        mensagem.idUsuario == usuarioLogadoId
            ? "sent"
            : "received";
           

        adicionarMensagem(mensagem.nomeUsuario, mensagem.mensagem, mensagem.timeStamp, tipoMensagem);
       
    });
}

window.onload = async () => {

    await carregarMensagens();

    conectarWebSocket();
};

function enviar() {
        
        const inputMensagem = document.getElementById("mensagem");
        const texto = inputMensagem.value;
       console.log("Enviando..");

        stompClient.send("/app/mensagem/" + sala, {}, JSON.stringify({
           mensagem: texto
        }));
        inputMensagem.value = "";

        
    }

    const inputMensagem = document.getElementById("mensagem");

inputMensagem.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        enviar();
    }
});

    

    function voltar(){
        window.location.href = "inicio.html";
    }



function adicionarMensagem(nome, mensagem, hora, tipo) {

    // cria a div principal da mensagem
    const divMensagem = document.createElement("div");

    // adiciona as classes
    divMensagem.classList.add("message");
    divMensagem.classList.add(tipo);

    // cria o nome do usuário
    const spanNome = document.createElement("span");
    spanNome.textContent = nome;

    // cria o texto da mensagem
    const pMensagem = document.createElement("p");
    pMensagem.textContent = mensagem;

    // cria o horário
    const spanHora = document.createElement("span");
    spanHora.textContent = hora;

    // coloca tudo dentro da div
    divMensagem.appendChild(spanNome);
    divMensagem.appendChild(pMensagem);
    divMensagem.appendChild(spanHora);

    // adiciona no chat
    document.getElementById("chat").appendChild(divMensagem);
}

