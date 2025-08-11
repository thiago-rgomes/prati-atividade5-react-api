# 📘Atividade 5 - Consumo de API com ReactJS +PraTi % Codifica

Aplicação criada em React que consome a API do TMDB para permitir que usuários busquem filmes, vejam detalhes e montem uma lista de favoritos.

Funcionalidades Obrigatórias

1. Página de Busca
Um campo de texto para o usuário digitar o termo.
Exibir lista de resultados com pôster, título, ano e botão para ver detalhes.
2. Paginação
Permitir navegar pelas páginas de resultados.
3. Página de Detalhes
Exibir informações completas (diretor, elenco, sinopse, avaliação) ao clicar em um filme.
4. Lista de Favoritos
Botão para adicionar/remover filmes da lista de favoritos.
Persistir favoritos em localStorage.
5. Tratamento de Erros & Loading
Exibir indicador enquanto aguarda resposta e mensagens de erro quando necessário.


## ✅ Pré-requisitos

É necessário ter o Node.js(https://nodejs.org/) instalado em sua máquina.

## 💾 Instalação

1. Clone o repositório: https://github.com/thiago-rgomes/prati-atividade5-react-api

2. Instale as dependências necessárias com: 

```javascript
  npm install
```


## ▶️ Como executar os exercícios

Para executar o projeto, utilize o comando:

```javascript
  npm run dev
```


## 📁 Estrutura do Projeto
```
/app
│
├── public/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Pagination.jsx
│   │   ├── SearchBar.jsx
|   |   └── Spinner.jsx
│   │
│   ├── hooks/
│   │   └── useFavorites.js
│   │
│   ├── pages/
│   │   ├── Favorites.jsx
│   │   ├── Home.jsx
│   │   └── Movie.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md

```