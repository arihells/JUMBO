# Symfony + Docker + Node.js Starter

Este projeto fornece um ambiente básico para iniciar um projeto Symfony utilizando Docker e suporte a Node.js (útil com Webpack Encore).

## Como usar

1. Subir containers:

```bash
docker-compose up -d
```

2. Criar projeto Symfony dentro do container:

```bash
docker exec -it symfony_php bash
composer create-project symfony/skeleton .
```

3. Instalar Webpack Encore (opcional):

```bash
composer require symfony/webpack-encore-bundle
docker exec -it symfony_node bash
npm install
npm run dev
```

Acesse: http://localhost:8080
