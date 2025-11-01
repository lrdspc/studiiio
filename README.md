# 💪 Fitness Primeiro - PWA Personal Training Manager

Um Progressive Web App completo para personal trainers e seus alunos, com funcionalidades offline, design moderno e experiência otimizada para mobile.

![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8)

## ✨ Funcionalidades

### Para Alunos
- 📱 Dashboard com calendário de atividades
- 🤖 Sugestões de treino com IA (Google Gemini)
- ⏱️ Workout Player interativo com timer de descanso
- ✅ Marcação de séries completadas
- 📊 Gráficos de progresso e evolução
- 📜 Histórico completo de treinos
- 👤 Perfil personalizável

### Para Personal Trainers
- 👥 Gerenciamento de alunos
- 📋 Criação de fichas de treino personalizadas
- 📚 Biblioteca com 50+ exercícios categorizados
- 📈 Analytics e relatórios de progresso
- 🎯 Atribuição de treinos por aluno

### PWA Features
- 📲 Instalável em qualquer dispositivo
- 🔌 Funciona 100% offline
- 💾 Cache inteligente de dados
- 🔔 Sistema de notificações
- 🌓 Tema dark/light
- 📱 Mobile-first design

## 🚀 Tecnologias

- **Framework**: Next.js 15.3.3 (App Router)
- **UI**: React 18.3.1 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Charts**: Recharts
- **Validation**: Zod
- **AI**: Google Gemini (via Genkit)
- **State**: Context API + localStorage
- **PWA**: Service Worker + Manifest

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/fitness-primeiro.git

# Entre na pasta
cd fitness-primeiro

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🎮 Como Usar

### Acesso Rápido (Demo)
1. Na tela inicial, escolha entre "Aluno" ou "Personal"
2. Clique em "Acesso Rápido" para entrar sem login
3. Explore todas as funcionalidades!

### Como Aluno
- Visualize seu treino atual no dashboard
- Clique em "Plano" para ver todas as fichas disponíveis
- Inicie um treino e use o timer interativo
- Marque séries como completadas
- Acompanhe seu progresso nos gráficos

### Como Personal Trainer
- Gerencie seus alunos na aba "Alunos"
- Crie novas fichas em "Fichas de Treino"
- Escolha exercícios da biblioteca
- Configure séries, repetições e pesos
- Atribua fichas aos alunos

## 📱 Instalação como PWA

1. Abra o app no navegador
2. Clique no banner de instalação que aparece
3. Ou use o menu do navegador: "Adicionar à tela inicial"
4. Pronto! Agora você tem um app nativo

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # Páginas Next.js (App Router)
│   ├── student/           # Área do aluno
│   ├── trainer/           # Área do personal trainer
│   └── page.tsx           # Tela de login
├── components/            # Componentes reutilizáveis
│   ├── ui/               # Componentes shadcn/ui
│   └── layout/           # Componentes de layout
├── contexts/             # Context API
├── lib/                  # Utilitários e tipos
│   ├── types.ts         # TypeScript types
│   └── mock-data.ts     # Dados de demonstração
└── ai/                   # Integração com IA
```

## 🎨 Design System

- **Cores Primárias**: Verde fitness (#90EE90)
- **Tema**: Dark/Light mode
- **Tipografia**: Arial, Arial Black
- **Componentes**: shadcn/ui
- **Responsivo**: Mobile-first

## 📊 Mock Data

O projeto inclui dados de demonstração:
- 50 exercícios categorizados
- 3 alunos exemplo
- 3 fichas de treino
- Histórico de treinos

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento
npm run build        # Build de produção
npm run start        # Servidor de produção
npm run lint         # Linter
npm run typecheck    # Verificação de tipos
npm run genkit:dev   # Genkit AI dev server
```

## 🌐 Deploy

O projeto está pronto para deploy em:
- Vercel (recomendado)
- Netlify
- Firebase Hosting
- Qualquer plataforma que suporte Next.js

## 📝 Variáveis de Ambiente

```env
GOOGLE_GENAI_API_KEY=sua_chave_aqui
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
1. Fazer fork do projeto
2. Criar uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com 💪 por [Seu Nome]

## 🙏 Agradecimentos

- shadcn/ui pelos componentes incríveis
- Vercel pelo Next.js
- Google pelo Gemini AI
- Comunidade open source

---

⭐ Se este projeto te ajudou, considere dar uma estrela!
