const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const port = 3000;

const config = {
  host: 'db',
  user: 'root',
  password: 'root',
  database: 'nodedb'
};

async function waitForDatabase() {
  const maxRetries = 10;
  const retryDelay = 3000;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`Tentativa ${i + 1}/${maxRetries} - Conectando ao banco...`);
      const connection = await mysql.createConnection(config);
      await connection.execute('SELECT 1');
      await connection.end();
      console.log('Banco de dados conectado com sucesso!');
      return true;
    } catch (error) {
      console.log(`Falha na conexão (tentativa ${i + 1}):`, error.message);
      if (i === maxRetries - 1) {
        throw new Error('Não foi possível conectar ao banco após múltiplas tentativas');
      }
      await new Promise(resolve => setTimeout(resolve, retryDelay));
    }
  }
}

async function initDatabase() {
  try {
    const connection = await mysql.createConnection(config);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS people (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.end();
    console.log('Tabela people inicializada');
  } catch (error) {
    console.error('Erro ao inicializar tabela:', error);
    throw error;
  }
}

app.get('/', async (req, res) => {
  try {
    const connection = await mysql.createConnection(config);

    const names = [
      'Wesley Willians', 'Full Cycle', 'Luiz Carlos', 'João Silva',
      'Maria Santos', 'Pedro Oliveira', 'Ana Costa', 'Carlos Lima'
    ];
    const randomName = names[Math.floor(Math.random() * names.length)];

    await connection.execute(
      'INSERT INTO people (name) VALUES (?)',
      [randomName]
    );

    const [rows] = await connection.execute('SELECT name FROM people ORDER BY created_at DESC');

    await connection.end();

    let html = '<h1>Full Cycle Rocks!</h1>';
    html += '<ul>';
    rows.forEach(row => {
      html += `<li>${row.name}</li>`;
    });
    html += '</ul>';

    res.send(html);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).send('<h1>Full Cycle Rocks!</h1><p>Database connection error</p>');
  }
});

async function startApp() {
  try {
    console.log('Iniciando aplicação...');
    await waitForDatabase();
    await initDatabase();
    
    app.listen(port, () => {
      console.log(`App rodando na porta ${port}`);
      console.log('Aplicação pronta para receber requisições!');
    });
  } catch (error) {
    console.error('Erro crítico ao iniciar aplicação:', error);
    process.exit(1);
  }
}

startApp();