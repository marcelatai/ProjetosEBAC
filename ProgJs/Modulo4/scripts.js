
const listaClientes = document.getElementById("listaClientes");
const formCliente = document.getElementById("formCliente");

// Função para listar os clientes
function listarClientes() {

    fetch("https://crudcrud.com/api/ba9b88b3c0cc4be18ab47e48ae7b35a1/clientes")
        .then(resposta => {

            if (!resposta.ok) {
                throw new Error("Erro ao buscar clientes");
            }

            return resposta.json();
        })

        .then(clientes => {

            // Limpar a lista antes de adicionar os clientes
            listaClientes.innerHTML = "";

            clientes.forEach(cliente => {

                const item = document.createElement("li");

                item.innerHTML = `<div> <strong>${cliente.nome}</strong>
                        <span>${cliente.email}</span> </div>

                    <button onclick="excluirCliente('${cliente._id}')"> Excluir </button>`;

                listaClientes.appendChild(item);
            });
        })

        .catch(erro => {
            console.log("Erro:", erro);
        });
}


// Função excluir um cliente
function excluirCliente(id) {

    fetch(`${"https://crudcrud.com/api/ba9b88b3c0cc4be18ab47e48ae7b35a1/clientes"}/${id}`, {
        method: "DELETE"
    })

    .then(resposta => {

        if (!resposta.ok) {
            throw new Error("Erro ao excluir cliente");
        }

        console.log("Cliente excluído com sucesso!");

        // Atualizar a lista
        listarClientes();
    })

    .catch(erro => {
        console.log("Erro:", erro);
    });
}


// Cadastrar clientes
formCliente.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const cliente = {
        nome: nome,
        email: email
    };

    fetch("https://crudcrud.com/api/ba9b88b3c0cc4be18ab47e48ae7b35a1/clientes", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(cliente)

    })

    .then(resposta => {

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar cliente");
        }

        return resposta.json();
    })

    .then(clienteCadastrado => {

        console.log("Cliente cadastrado:", clienteCadastrado);

        // Limpar os campos
        document.getElementById("nome").value = "";
        document.getElementById("email").value = "";

        // Atualizar a lista de clientes
        listarClientes();
    })

    .catch(erro => {
        console.log("Erro:", erro);
    });

});


// Ao carregar a página carregar, buscar os clientes
listarClientes();
