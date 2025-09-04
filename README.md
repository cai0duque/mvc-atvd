# MVC Atividade — TypeScript + Node.js + SQLite (Prisma) + Express 5 + Twig

Aplicação MVC feita para a disciplina de Desenvolvimento Web (Prof. Marcos Aurélio).  
Stack: **TypeScript (ESM/NodeNext), Express 5, Prisma (SQLite), Twig**.

> A camada de **View** será evoluída depois em sala — este projeto já entrega **Models, Controllers e Rotas** funcionando (CRUD básico de Posts, Categorias e Tags).

---

## ✅ Requisitos

- **Node.js 20+**
- **npm 8+**
- SQLite embutido (arquivo `database.sqlite` na **raiz** do projeto)

---

## 📦 Instalação e Setup

```bash
# clonar
git clone https://github.com/cai0duque/mvc-atvd.git
cd mvc-atvd

# instalar dependências
npm install

# gerar Prisma Client (e aplicar schema se necessário)
npx prisma generate
# se estiver rodando a primeira vez e quiser criar/atualizar o banco:
npx prisma migrate dev --name init
