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

//Buscar produtos por id
app.get('/produto/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const produto = await Produto.findByPk(id);

        if (!produto) {
            return res.status(404).json({
                erro: `Produto com ID ${id} não encontrado`
            });
        }

        res.status(200).json({
            mensagem: "Sucesso ao trazer o produto!",
            data: produto
        });

    } catch (err) {
        console.error(err);

        if (err.name === "SequelizeValidationError") {
            return res.status(400).json({
                erro: err.errors.map(e => e.message)
            });
        }

        res.status(500).json({ erro: "Erro ao buscar produto" });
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

//Atualizar o produto
app.put('/produto/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const payload = req.body;

        // Verifica se o produto existe
        const produto = await Produto.findByPk(id);

        if (!produto) {
            return res.status(404).json({
                erro: "Produto não encontrado"
            });
        }

        // Atualiza o produto
        //await Produto.update(payload, where: {id})
        await produto.update(payload);

        res.status(200).json({
            mensagem: "Produto atualizado com sucesso!",
            data: produto,
        });

    } catch (err) {
        console.error(err);

        // Tratar erros de validação do Sequelize
        if (err.name === "SequelizeValidationError") {
            return res.status(400).json({
                erro: err.errors.map(e => e.message)
            });
        }

        res.status(500).json({ erro: "Erro ao atualizar produto" });
    }
});

//Deletar produto
app.delete('/produto/:id', async (req, res) => {
    try {
        const id = req.params.id;

        // Verifica se o produto existe
        const produto = await Produto.findByPk(id);

        if (!produto) {
            return res.status(404).json({
                erro: "Produto não encontrado"
            });
        }

        // Deleta o produto
        await produto.destroy();

        res.status(200).json({
            mensagem: "Produto deletado com sucesso!",
            data: { id: id }
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({ erro: "Erro ao deletar produto" });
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