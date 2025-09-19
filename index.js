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
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    setTimeout(initDatabase, 5000);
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

app.listen(port, () => {
  console.log(`App running on port ${port}`);
  initDatabase();
});