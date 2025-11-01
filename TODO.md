# Plano de Tarefas - Fitness Primeiro PWA

Este arquivo rastreia as funcionalidades pendentes para completar o front-end do aplicativo com dados mockados, seguindo as melhores práticas de um PWA de 2025.

## 📋 Lista de Tarefas

### PWA e Funcionalidades Essenciais
- [x] **Configurar Manifest.json**: Adicionar `manifest.json` e ícones para tornar o app instalável. (FEITO)
- [x] **Implementar Service Worker**: Criar `sw.js` para cache e funcionalidade offline avançada. (FEITO)
- [x] **Ícones PWA**: Criar ícones 192x192 e 512x512. (FEITO)
- [x] **PWAInstaller**: Componente para prompt de instalação. (FEITO)
- [x] **OfflineIndicator**: Indicador de status offline. (FEITO)

### Sistema de Estado
- [x] **Context API**: Implementar gerenciamento de estado global. (FEITO)
- [x] **localStorage**: Persistência de dados offline. (FEITO)
- [x] **AuthGuard**: Proteção de rotas. (FEITO)

### Funcionalidades do Aluno
- [x] **Integrar Sugeridor de IA**: Adicionar o componente `AIWorkoutSuggester` no dashboard do aluno. (FEITO)
- [x] **Player de Treino Interativo**: (FEITO)
    - [x] Timer de descanso funcional.
    - [x] Marcar séries como "concluídas".
    - [x] Registrar peso e repetições.
    - [x] Navegação entre exercícios do treino.
    - [x] Vibração tátil ao fim do descanso.

### Funcionalidades do Personal Trainer
- [x] **Fluxo de Criação de Ficha**: (FEITO)
    - [x] Criar a página `trainer/workouts/new`.
    - [x] Desenvolver o componente `WorkoutBuilder`.
    - [x] Permitir a atribuição da nova ficha a um aluno.
- [ ] **Gerenciamento de Alunos**:
    - [ ] Criar modal ou página para "Adicionar Novo Aluno".
    - [ ] Implementar a lógica para editar e remover alunos (no front-end).

### Base de Dados
- [x] **Expandir Mock Data**: Adicionar 50+ exercícios categorizados. (FEITO)
- [x] **Mais Treinos**: Adicionar mais fichas de exemplo. (FEITO)

### Qualidade de Código e Melhorias
- [x] **Centralizar Imagens**: Mover todas as imagens `picsum.photos` para `placeholder-images.json`. (FEITO)
- [x] **Corrigir `package.json`**: Remover porta fixa do script `dev`. (FEITO)

### Recursos Avançados (Opcional)
- [ ] Drag-and-drop no WorkoutBuilder
- [ ] Geolocalizacão para check-in
- [ ] Câmera para fotos de progresso
- [ ] Exportação de relatórios em PDF
- [ ] Notificações push
- [ ] Validação de formulários com Zod
