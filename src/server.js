import express from 'express';

//Importar models aqui
import './models/Produto.js'
import { sequelize } from './config/database.js';
import { Produto } from './models/Produto.js';

const HOST = '127.0.0.1'
const PORT = '5000'

const app = express();

// Middlewares
app.use(express.json())

app.get('/', (req, res) => {
    res.send('API de Produtos funcionando 🚀');
})

//Buscar produtos
app.get('/produtos', async (req, res) => {
    try {
        const produtos = await Produto.findAll()

        res.status(200).json({
            mensagem: "Sucesso ao trazer os produtos!",
            size: produtos.length,
            data: produtos,
        });
    } catch (err) {
        console.error(err);

        // erros de validação do Sequelize
        if (err.name === "SequelizeValidationError") {
            return res.status(400).json({
                erro: err.errors.map(e => e.message)
            });
        }

        res.status(500).json({ erro: "Erro ao buscar produtos"});
    }
});


//Criar um produto
app.post('/produto', async (req, res) => {
    try {
        //payload é o produto que vem do request, através do body
        const payload = req.body;

        const produto = await Produto.create(payload)

        res.status(201).json({
            mensagem: "Produto criado com sucesso!",
            data: produto,
        });

    } catch (err) {
        console.error(err);

        // erros de validação do Sequelize
        if (err.name === "SequelizeValidationError") {
            return res.status(400).json({
                erro: err.errors.map(e => e.message)
            });
        }

        res.status(500).json({ erro: "Erro ao criar produto"});

    }
});

async function conectDB() {
    try {
    await sequelize.authenticate()
    console.log('🟢 Conectado ao banco de dados!');
} catch (error) {
    console.error('🔴 Erro ao conectar no banco:', error);
}}

//Conectanto DB
conectDB();

async function start() {
  try {
    await sequelize.authenticate();
    console.log("🎉 Conectado ao Postgres Neon com sucesso!");

    await sequelize.sync({ alter: true}); // ou { force: true} se quiser recriar
    console.log("📦 Modelos sincronizados com o banco!");

    app.listen(process.env.PORT, () =>
      console.log(`🚀 Servidor rodando na porta http://${HOST}:${PORT}`)
    );
  } catch (err) {
    console.error("Erro ao iniciar o servidor:", err);
  }
}

//Iniciando o server
start();