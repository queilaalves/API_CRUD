import livroRepository from "../repository/repository.js";

async function createLivroService(novoLivro) {
    const livroSalvo = await livroRepository.createLivroRepository(novoLivro);

    if (!livroSalvo) {
        throw new Error("Erro ao criar novo livro!");
    }

    return livroSalvo;
}

async function readAllLivroService() {
    const livros = await livroRepository.readAllLivroRepository();

    return livros;
}

async function deleteLivroService(id_livro) {
    const mensagemRetorno = await livroRepository.deleteLivroRepository(id_livro);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar livro!");
    }

    return mensagemRetorno;
}

async function updateLivroService(id, livroAlterado) {

    const livroRetorno = await livroRepository.updateLivroRepository(id, livroAlterado);

    if (!livroRetorno) {
        throw new Error("Erro ao atualizar o livro!");
    }

    return livroRetorno;
}

export default {
    createLivroService,
    readAllLivroService,
    deleteLivroService,
    updateLivroService
}