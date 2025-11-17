# Sondagem App

Aplicativo para controle de despesas e autenticação de usuários.

## Instruções para Inicialização

1. **Pré-requisitos:**
   - Node.js (recomendado v18+)
   - npm ou yarn
   - Expo CLI

2. **Instale as dependências:**
   ```sh
   npm install
   # ou
   yarn install
   ```

3. **Inicie o projeto:**
   ```sh
   npm start
   # ou
   yarn start
   ```
   Ou,
   ```sh
   npx expo start
   ```

4. **Configuração adicional:**
   - Certifique-se de configurar variáveis de ambiente, se necessário (ex: `.env`).
   - Ajuste endpoints de API em `src/api/axios.ts` conforme seu backend.

## Pontos de Melhoria (Com mais tempo)

- Melhorar UI da tela de despesas
- Construir tela Home
- Melhorar UI da tela de perfil
- Criar Toast global para feedbacks de sucesso e erro
- Implementar componentização DRY (evitar repetição de código)
- Implementar função para deixar tema dinâmico (light/dark)
- Adicionar testes unitários e de integração
- Implementar validação de formulários mais robusta
- Adicionar loading states e skeletons para melhor UX
- Melhorar tratamento de erros nas requisições

## Estrutura do Projeto

- `src/api/` — Serviços de API
- `src/contexts/` — Contextos globais (ex: autenticação)
- `src/pages/` — Telas principais do app
- `src/routes/` — Rotas e navegação
- `src/theme/` — Temas e estilos globais
- `src/types/` — Tipagens TypeScript
- `src/utils/` — Utilitários gerais