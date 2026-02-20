
---

# 📘 README — Production Control Frontend

```markdown
# 🎨 Production Control — Frontend

Frontend da aplicação **Production Control System**, desenvolvido como parte de um projeto fullstack para controle de produção industrial.

A aplicação consome uma API REST construída com Spring Boot e exibe as funcionalidades principais do sistema com layout moderno no padrão SaaS.

---

## 🚀 Tecnologias Utilizadas

- React
- Vite
- Axios
- React Router
- React Hook Form
- Tailwind CSS
- JavaScript (ES6+)

---

## 🎨 Interface & Design

A interface foi estruturada seguindo um padrão moderno inspirado em aplicações SaaS.

### 🔹 Padrões Visuais Aplicados

- Fundo neutro (gray-100)
- Cards brancos com sombra suave
- Botões primários (azul)
- Botões de ação destrutiva (vermelho)
- Inputs arredondados
- Tabelas limpas e responsivas
- Navbar responsiva (desktop + mobile)
- Layout centralizado com container fixo
- Separação clara entre área de ação e listagem

### 🔹 Sistema de Layout

Foi implementado um componente base:

- `AppShell` → Responsável pelo layout global da aplicação
- Navbar fixa no topo
- Área central de conteúdo padronizada

---

## 🧩 Componentização

Componentes reutilizáveis criados para manter consistência visual:

```

components/
AppShell.jsx
Navbar.jsx
ui.jsx

```

Dentro de `ui.jsx`:

- Card
- CardHeader
- CardBody
- Button (primary, danger, ghost)
- Input
- Label

Isso permite padronização e reutilização em todas as telas.

---

## 📦 Funcionalidades Implementadas

### 🟢 Products
- Criar produto
- Listar produtos
- Atualizar produto (edição inline)
- Deletar produto
- Busca por nome
- Formatação de preço (BRL)

### 🟢 Raw Materials
- Criar matéria-prima
- Listar matérias-primas
- Atualizar matéria-prima
- Deletar matéria-prima
- Busca por nome

### 🟢 Association (Product ↔ Raw Material)
- Criar associação
- Listar associações
- Deletar associação
- Busca por produto ou matéria-prima

### 🟢 Production Suggestion
- Geração de sugestão de produção
- Exibição de:
  - Produtos sugeridos
  - Quantidade possível
  - Valor total estimado
- Cards de resumo
- Tabela organizada e responsiva

---

## 🏗️ Arquitetura do Projeto

Estrutura baseada em separação de responsabilidades:

```

src/
api/              # Comunicação com backend (Axios)
pages/            # Páginas principais
components/       # Componentes reutilizáveis
components/ui.jsx # Sistema visual padronizado

```

### 📌 Padrões Aplicados

- Separação da camada de API
- Componentização
- Gerenciamento de estado com Hooks
- Integração frontend/backend desacoplada
- Layout centralizado reutilizável
- Busca client-side
- Formatação de valores monetários
- Interface responsiva

---

## 🔌 Integração com Backend

A aplicação consome endpoints REST expostos pelo backend Spring Boot.

Base URL padrão:

```

[http://localhost:8080](http://localhost:8080)

````

Endpoints consumidos:

- `/products`
- `/raw-materials`
- `/association`
- `/production/suggestion`

---

## ▶️ Como Executar o Projeto

Instalar dependências:

```bash
npm install
````

Rodar aplicação:

```bash
npm run dev
```

Aplicação disponível em:

```
http://localhost:5173
```

---

## 🎯 Objetivo do Projeto

Demonstrar:

* Consumo de API REST
* Estruturação de frontend moderno
* Integração com backend real
* Implementação de CRUD completo
* Organização e componentização
* Aplicação de padrão visual consistente
* Responsividade e experiência de usuário

---


## 👨‍💻 Autor

Diego Santeli Silva
Desenvolvedor Backend com capacidade de integração Frontend

```

