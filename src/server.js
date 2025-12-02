import express from 'express';

//Importar models aqui
import './models/Produto.js'
import { sequelize } from './config/database.js';

const HOST = '127.0.0.1'
const PORT = '5000'

const app = express();

// Middlewares
app.use(express.json())

app.get('/', (req, res) => {
    res.send('API de Produtos funcionando 🚀');
})

async function conectDB() {
    try {
    await sequelize.authenticate()
    console.log('🟢 Conectado ao banco de dados!');
} catch (error) {
    console.error('🔴 Erro ao conectar no banco:', error);
}}

//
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