# Plano de Tarefas - Fitness Primeiro PWA

Este arquivo rastreia as funcionalidades pendentes para completar o front-end do aplicativo com dados mockados, seguindo as melhores práticas de um PWA de 2025.

## 📋 Lista de Tarefas

### PWA e Funcionalidades Essenciais
- [x] **Configurar Manifest.json**: Adicionar `manifest.json` e ícones para tornar o app instalável. (FEITO)
- [x] **Implementar Service Worker**: Criar `sw.js` para cache e funcionalidade offline básica. (FEITO)

### Funcionalidades do Aluno
- [x] **Integrar Sugeridor de IA**: Adicionar o componente `AIWorkoutSuggester` no dashboard do aluno. (FEITO)
- [ ] **Player de Treino Interativo**:
    - [ ] Fazer o timer de descanso funcionar.
    - [ ] Permitir que o aluno marque séries como "concluídas".
    - [ ] Adicionar lógica para registrar peso e repetições.
    - [ ] Implementar navegação entre exercícios do treino.

### Funcionalidades do Personal Trainer
- [ ] **Fluxo de Criação de Ficha**:
    - [ ] Criar a página `trainer/workouts/new`.
    - [ ] Desenvolver o componente `WorkoutBuilder` com drag-and-drop.
    - [ ] Permitir a atribuição da nova ficha a um aluno.
- [ ] **Gerenciamento de Alunos**:
    - [ ] Criar modal ou página para "Adicionar Novo Aluno".
    - [ ] Implementar a lógica para editar e remover alunos (no front-end).

### Qualidade de Código e Melhorias
- [x] **Centralizar Imagens**: Mover todas as imagens `picsum.photos` para `placeholder-images.json`. (FEITO)
- [x] **Corrigir `package.json`**: Remover porta fixa do script `dev`. (FEITO)
