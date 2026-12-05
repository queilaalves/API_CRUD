import livroService from "../services/service.js";

async function createLivroController(request, response) {
    const novoLivro = request.body;

    try {
        const livroSalvo = await livroService.createLivroService(novoLivro);

        response.status(201).send(livroSalvo);
    } catch(error) {
        response.status(400).send(error.message);
    }
}

async function readAllLivroController(request, response) {

    try {
       const livros = await livroService.readAllLivroService();
       
       response.status(200).send({livros});
    } catch(error) {
        response.status(404).send(error.message);
    }
}
 async function deleteLivroController(request, response) {
    const { id } = request.params;

    try {
        const retorno = await livroService.deleteLivroService(id);
        response.status(200).send(retorno);       
    } catch(error) {
       response.status(400).send(error.message); 
    }

}
async function updateLivroController(request, response) {
    const {id} = request.params;
    const livroAlterado = request.body;

    try {
        const livroRetorno = await livroService.updateLivroService(id, livroAlterado);

        response.status(200).send(livroRetorno);
    } catch(error) {
        response.status(400).send(error.message);
    }

}

export default {
    createLivroController,
    readAllLivroController,
    deleteLivroController,
    updateLivroController
}