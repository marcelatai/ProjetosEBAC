//modularizaço (Es modules)
import {Categoria, ListaGastosPorCategoria} from "./classes.js";
import {valorValido, atualizarInterface, mostrarMensagem } from "./utils.js";

// Criação das categorias utilizando POO.
const gastosPorCategoria = new ListaGastosPorCategoria(
    new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros")
)

// Seleção dos elementos do DOM.
const formulario = document.querySelector("#form-gasto");
const campoValor = formulario.elements.valor;
const campoCategoria = formulario.elements.categoria;

// Manipulação do formulário utilizando addEventListener.
formulario.addEventListener("submit", evento => {
evento.preventDefault();

const valorInformado = campoValor.value;
const categoriaInformada = campoCategoria.value;

// Validação do valor.
if (!valorValido(valorInformado)) {
    mostrarMensagem("Digite um valor maior que zero.");
    campoValor.focus();
    return;
}

// Validação da categoria.
if (!categoriaInformada) {
    mostrarMensagem("Selecione uma categoria.");
    campoCategoria.focus();
    return;
}

// find() localiza a categoria correspondente.
const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);

if (!categoria) {
    mostrarMensagem("A categoria selecionada não foi encontrada.");
    return;
}

// Atualiza o objeto da categoria.
categoria.adicionarValor(valorInformado);

// Atualiza a interface sem recarregar a página.
atualizarInterface(gastosPorCategoria);

// Limpa o formulário.
formulario.reset();

mostrarMensagem("Gasto adicionado com sucesso!", "sucesso");

campoValor.focus();

});

// Inicializa a interface.
atualizarInterface(gastosPorCategoria);