import express from "express";
import conectaNaDatabase from "./config/dbConect.js";
import routes from "./routes/index.js"

const conexao = await conectaNaDatabase();

conexao.on("error", (erro) => {
    console.error("erro de conexão", erro);
});

conexao.once("open", () => {
console.log("conexão feita com o banco com sucesso");
});

const app = express();
routes(app);



app.delete("/livros/:id", (req, res) =>{
    const index = buscaLivro(req.params.id);
    livros.splice(index, 1);
    res.status(200).send("Livro removido com sucesso");
});

export default app;

//mongodb+srv://admin:<db_password>@cluster0.rfylsdv.mongodb.net/?appName=Cluster0
