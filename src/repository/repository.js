import db from "../config/database.js";

db.run(`
    CREATE TABLE IF NOT EXISTS livro(
      id_livro INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo  TEXT  NOT NULL,
        autor TEXT NOT NULL,
        genero  TEXT  NOT NULL,
        editora  TEXT  NOT NULL

    )
`);

function createLivroRepository(novoLivro) {
    return new Promise((resolve, reject) => {
        const {
            titulo,
            autor,
            genero,
            editora
        } = novoLivro;

        db.run(
            `INSERT INTO livro (titulo, autor, genero, editora)
            VALUES(?,?,?,?)`,
            [titulo, autor, genero, editora],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(novoLivro);
                }
            }
        )
    });
}

function readAllLivroRepository() {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM livro`,
            [],
            (error, rows) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(rows);
                }
            }
        );
    });
}
function deleteLivroRepository(id) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM livro WHERE id_livro = ?`,
            [id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message: "Livro excluído com sucesso!"
                    });
                }
            }
        );
    });
}
function updateLivroRepository(id, livroAlterado) {
    return new Promise((resolve, reject) => {
        const {
            titulo,
            autor,
            genero,
            editora
        } = livroAlterado;

        db.run(
            `UPDATE livro
            SET titulo  = ?,
                autor = ?,
                genero  = ?,
                editora  = ?
            WHERE id_livro = ?`,
            [titulo, autor, genero, editora, id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(livroAlterado);
                }
            }
        );
    });
}


export default {
    createLivroRepository,
    readAllLivroRepository,
    deleteLivroRepository,
    updateLivroRepository
      
}