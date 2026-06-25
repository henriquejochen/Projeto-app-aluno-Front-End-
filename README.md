# Portal do Aluno — App React

Projeto desenvolvido como trabalho final (ABP N3) da disciplina de **Front-end** do curso de Engenharia de Software — SATC.

A proposta foi converter um sistema de portal do aluno previamente desenvolvido em HTML, CSS e JavaScript puro em uma **Single Page Application (SPA)** utilizando React com Vite.

---

## Tecnologias utilizadas

- React 19
- Vite
- React Router DOM
- Context API
- GitHub REST API

---

## Funcionalidades

- **Login** com validação de campos e redirecionamento para o dashboard
- **Esqueci minha senha** com validação de e-mail e feedback de envio
- **Cadastro em 2 passos** com validação em cada etapa
- **Dashboard** com saudação dinâmica e consumo da API do GitHub (loading / erro / dados)
- **Disciplinas** listadas dinamicamente com `.map()` e `key`, exibindo progresso de cada curso
- **Perfil** com foto, nome, bio e estatísticas buscados da API do GitHub
- **Tutor IA** com chat interativo usando estado local
- **Menu** com `NavLink` e destaque visual da rota ativa
- **Responsividade** com menu hamburger e layout adaptado para dispositivos móveis

---

## Como rodar o projeto

**Pré-requisitos:** Node.js instalado

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev
```

Acesse em: [http://localhost:5173](http://localhost:5173)

> **Dica:** No campo de login, use seu username do GitHub para ver seus dados reais no Dashboard e na tela de Perfil.

---

## Estrutura do projeto

```
src/
├── components/
│   ├── InputField.jsx   # Campo de formulário reutilizável
│   └── Menu.jsx         # Navegação com NavLink e menu mobile
├── context/
│   └── UsuarioContext.jsx  # Context API com dados do usuário
├── pages/
│   ├── LoginPage.jsx
│   ├── RegistroPage.jsx
│   ├── EsqueceuPage.jsx
│   ├── DashboardPage.jsx
│   ├── DisciplinasPage.jsx
│   ├── PerfilPage.jsx
│   └── TutorIAPage.jsx
├── services/
│   └── githubService.js  # Integração com a API do GitHub
├── main.jsx              # Configuração das rotas
└── style.css             # Estilos globais
```

---

## Autor

Henrique Jochen — Engenharia de Software — SATC  
GitHub: [@henriquejochen](https://github.com/henriquejochen)
