# Desafio Full Cycle - Nginx + Node.js + MySQL

Este projeto implementa o desafio Full Cycle onde:
- Nginx atua como proxy reverso
- Aplicação Node.js conecta com MySQL
- Cada requisição adiciona um nome aleatório na tabela `people`
- Retorna "Full Cycle Rocks!" + lista de nomes cadastrados

## Docker Hub

🐳 **Imagem disponível no Docker Hub:** [mayconws/fullcycle-nginx-nodejs-app](https://hub.docker.com/r/mayconws/fullcycle-nginx-nodejs-app)

## Como executar

```bash
docker-compose up -d
```

A aplicação estará disponível em: http://localhost:8080