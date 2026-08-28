//Funções Pura
export const valorValido = valor => {
    const numero = Number(valor);
    return Number.isFinite(numero) && numero > 0;
};

export const formatarMoeda = valor => {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL"});
};
//Funções auxiliares
export const obterElemento = id => {
    return document.getElementById(id);
};

export const atualizarInterface = gastosPorCategoria => {
    const categorias = gastosPorCategoria.categorias;

// map() cria uma nova coleção de elementos formatados.
    const elementos = categorias.map(categoria => ({
        nome: categoria.nome,
        valor: formatarMoeda(categoria.valor)
    }));

    elementos.forEach(({ nome, valor }) => {
        const elemento = obterElemento(nome);

        if (elemento) {
        elemento.textContent = `${nome}: ${valor}`;
        }
    });
    const elementoTotal = obterElemento("Total");

        if (elementoTotal) {
        elementoTotal.textContent = `Total: ${formatarMoeda(gastosPorCategoria.obterTotal())}`;
    };
};

export const mostrarMensagem = (mensagem, tipo = "erro") => {
    const elemento = obterElemento("mensagem");
    
    if (elemento) {
    elemento.textContent = mensagem;
    elemento.className = `mensagem ${tipo}`;
    };
};