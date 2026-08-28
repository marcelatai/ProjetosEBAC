export class Categoria {
    //encapsulamento com campo privado
    #nome;
    #valor;
    constructor(nome){
        this.#nome = nome;
        this.#valor = 0;
    }
    //uso getters
    get valor(){
        return this.#valor;
    }

    get nome(){
        return this.#nome;
    }

    //manipulação do estado

    adicionarValor(valor){
        this.#valor += Number(valor);
    }
}

export class ListaGastosPorCategoria {
    #categorias;
    //Rest Operator
    constructor(...categorias){
        this.#categorias = categorias;
    }

    get categorias(){
        return this.#categorias;
    }

    obterCategoriaPorNome(nome){
        //programação funcional
        return this.#categorias.find((categoria) => categoria.nome == nome);
    }

    obterTotal(){
        //redução de dados com reduce
        return this.#categorias.reduce((total, categoria) => total + categoria.valor, 0);
    }
}