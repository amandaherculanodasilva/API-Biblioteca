import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { conectarBanco } from "./config/database";
import livroRoutes from "./routes/livroRoutes";
import resenhaRoutes from "./routes/resenhaRoutes";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("API Biblioteca funcionando!");
});

app.use("/livros", livroRoutes);
app.use("/resenhas", resenhaRoutes);
async function iniciarServidor() {
    try {
        await conectarBanco();
        app.listen(Number(PORT), "0.0.0.0", () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    }
    catch (erro) {
        console.log("Não foi possível iniciar a API:", erro);
    }
}
iniciarServidor();
