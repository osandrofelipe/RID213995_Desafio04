# 🧩 Desafio 03 — Portfólio com React Hooks

## 📋 Descrição do Projeto

Este projeto foi desenvolvido como parte do **Desafio 03: Desenvolva um portfólio com React Hooks**, cujo objetivo é criar um portfólio profissional utilizando **React** e **Vite**, aplicando **Hooks** (`useState` e `useEffect`) e seguindo fielmente um dos templates propostos no **Figma**.

---

## 🎨 Template Escolhido

- **Template:** 03  
- **Motivo da escolha:** Optei pelo **Template 3** por apresentar um design mais **clean**, **organizado** e **focado na leitura**, o que reflete bem minha identidade profissional e o estilo minimalista que gosto de aplicar em meus projetos.  
  Além disso, o layout facilita a navegação e a clareza das informações, reforçando a ideia de um portfólio direto e funcional.

---

## ⚙️ Tecnologias Utilizadas

- **React 18**
- **Vite**
- **Tailwind CSS**
- **React Hooks** (`useState`, `useEffect`)
- **Fetch API (integração com repositórios do GitHub)**

---

## 🧠 Funcionalidades Implementadas

- Estrutura de componentes React organizada por seções (Header, Hero, BlogCard, ProjectItem, Footer).
- Uso de **Hooks** para controle de estado e efeitos:
  - `useState` para armazenar dados dinâmicos.
  - `useEffect` para consumo da API pública do GitHub.
- Responsividade total para telas menores.
- Layout fiel ao **Template 03** do Figma.
- Limite de largura máxima de **1224px**, com ajuste automático abaixo dessa resolução.
- Exibição dinâmica de projetos específicos do GitHub com fallback local.

---

## 🧩 Estrutura de Pastas

src/ 
├── App.jsx 
├── main.jsx 
├── components/ 
│ ├── Header.jsx 
│ ├── Hero.jsx 
│ ├── BlogCard.jsx 
│ ├── ProjectItem.jsx 
│ └── Footer.jsx
public/ 
├── img1.svg 
├── img2.svg 
├── img3.svg 
├── icons/ 
│ ├── face.svg 
│ ├── inst.svg 
│ ├── twt.svg 
│ └── link.svg 
└── resumo.pdf


## 📄 Recurso Adicional
Foi adicionado um botão de **download do resumo profissional (resumo.pdf)** no componente `Hero.jsx`.  
O arquivo `resumo.pdf` está localizado na pasta `public`, e o projeto está associado ao **RID: 213995**.

## 🔍 Filtragem de Projetos
A listagem de projetos foi personalizada para exibir apenas **repositórios específicos**, filtrados por nome e página correspondente da **API do GitHub** (page 2).  
Dessa forma, apenas os projetos selecionados são exibidos na seção de portfólio.

## 💡 Responsividade
O layout possui largura máxima de **1224px** e se adapta automaticamente a telas menores, garantindo uma experiência responsiva e consistente em diferentes dispositivos.

## 🧾 Licença
Este projeto foi desenvolvido para fins acadêmicos e profissionais, seguindo as boas práticas de desenvolvimento front-end e documentação técnica.

---

## 🧾 Critérios Atendidos

| Critério | Descrição | Status |
|-----------|------------|---------|
| **Documentação do Projeto** | Escolha do Template 03 e justificativa incluída neste README.md. | ✅ |
| **Utilização de React e Vite** | Projeto desenvolvido integralmente com React + Vite. | ✅ |
| **Estrutura do Projeto** | Informações pessoais substituindo os placeholders do template. | ✅ |
| **Utilização de Hooks** | Implementação de `useState` e `useEffect` no componente `ProjectItem.jsx`. | ✅ |

---

## 🚀 Execução do Projeto

### 1️⃣ Instalar dependências
```bash
npm install
