# Galeria de Fotos com Async/Await

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=white)

## 📌 Descricao
Galeria de fotos desenvolvida para demonstrar o uso de `async/await` no consumo de dados via `fetch`, com tratamento de erros e exibição de loading antes da renderizacao das imagens.

## 📋 Sumario
- [Objetivo](#-objetivo)
- [Requisitos tecnicos](#-requisitos-tecnicos)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [API utilizada](#-api-utilizada)
- [Como o asyncawait foi usado](#-como-o-asyncawait-foi-usado)
- [Capturas de tela](#-capturas-de-tela)
- [Tecnologias utilizadas](#-tecnologias-utilizadas)
- [Como executar](#-como-executar)
- [Desenvolvedor](#-desenvolvedor)
- [Agradecimentos e referencias](#-agradecimentos-e-referencias)

## 🎯 Objetivo
Construir uma galeria de fotos que consome dados de uma API e demonstra o uso de `async/await` com tratamento de erros, loading e renderizacao dinamica no DOM.

## ✅ Requisitos tecnicos
- Criar uma funcao `async` para buscar dados da API.
- Usar `await` com `fetch` para aguardar a resposta.
- Implementar `try/catch` dentro da funcao `async` para erros.
- Exibir loading spinner e substituir pelas imagens quando carregar.

## 🧱 Estrutura do projeto
```
/ (raiz)
├── index.html
├── data.json
├── assets/
│   ├── icons/
│   └── screenshots/
├── css/
│   ├── style.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
├── js/
│   └── script.js
└── README.md
```

## 🌐 API utilizada
- API local (arquivo `data.json`)

## 🧠 Como o async/await foi usado
- Uma funcao `async` centraliza a requisicao para a API.
- O `fetch` e aguardado com `await` para obter a resposta e converter o JSON.
- Um bloco `try/catch` garante tratamento de falhas e exibe uma mensagem amigavel.

## 🖼️ Capturas de tela
Preview do projeto (coloque a imagem em `assets/screenshots/preview.png`):

![Preview do projeto](assets/screenshots/preview.png)

## 🛠 Tecnologias utilizadas
- HTML5 semantico
- CSS3 (Grid, responsivo e animacoes)
- JavaScript (ES6+, async/await, fetch)

## ▶️ Como executar
Basta abrir o arquivo `index.html` no navegador.

## 👨‍💻 Desenvolvedor

**Guilherme Queiroz (Guielihan)**

<div style="display: flex; gap: 10px; flex-wrap: wrap;">
  <a href="https://discord.com/users/1297971679737413632">
    <img src="https://img.shields.io/badge/Discord-%235865F2.svg?style=for-the-badge&logo=discord&logoColor=white" alt="Discord">
  </a>
  <a href="https://www.instagram.com/devguielihan/">
    <img src="https://img.shields.io/badge/Instagram-%23E4405F.svg?style=for-the-badge&logo=Instagram&logoColor=white" alt="Instagram">
  </a>
  <a href="mailto:devguielihan@gmail.com">
    <img src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Gmail">
  </a>
</div>

### 🎓 Agradecimentos e Referencias

<div style="display: flex; gap: 10px; flex-wrap: wrap;">
  <a href="https://github.com/in100tiva">
    <img src="https://img.shields.io/badge/Prof._Luan_(GitHub)-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Prof Luan">
  </a>
  <a href="https://godevs.in100tiva.com/">
    <img src="https://img.shields.io/badge/Plataforma_GoDevs-8A2BE2?style=for-the-badge&logo=rocket&logoColor=white" alt="GoDevs">
  </a>
</div>

---

<p align="center">
  Feito com 💙 por Guielihan
</p>
