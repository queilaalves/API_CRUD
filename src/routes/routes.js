import livroController from "../controller/controller.js";
import { Router } from "express";

const livroRouter = Router();

livroRouter.post("/livros", livroController.createLivroController);

livroRouter.get("/livros", livroController.readAllLivroController);
livroRouter.delete("/livros/:id", livroController.deleteLivroController);

livroRouter.put("/livros/:id", livroController.updateLivroController);

export default livroRouter;