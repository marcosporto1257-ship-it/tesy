# PORTO | Gestão Contábil e Financeira - Next.js

Versao atual: **Porto360 0.9.0 - Central Integrada**

Consulte `HISTORICO_DE_VERSOES.md` para acompanhar toda a evolucao do sistema.

Nova versão em Next.js + React, criada separadamente para manter o projeto original intacto.

## Acesso inicial

Defina `ADMIN_USER`, `ADMIN_PASSWORD` e `SESSION_SECRET` no ambiente seguro da hospedagem. O projeto não distribui credenciais padrão.

## Executar

1. Instale Node.js 20 ou superior.
2. Execute `npm install`.
3. Copie `.env.example` para `.env.local` e troque a chave de sessão antes de publicar.
4. Execute `npm run dev`.
5. Acesse `http://localhost:3000`.

Os lançamentos são persistidos em `data/database.json`. Para produção com vários usuários, a próxima evolução recomendada é substituir esse arquivo por PostgreSQL.

## Recursos migrados

- Resumo e lançamentos com criação, edição e exclusão.
- Relatórios imprimíveis e exportação CSV para Excel/Google Planilhas.
- Compartilhamento de resumo por WhatsApp e e-mail.
- Área de insights financeiros com IA local.
- Carteira, usuários, configurações e central de integrações.
- Carteira de investimentos com renda fixa, ações, fundos, FIIs, ETFs, criptomoedas, previdência e outros.
- Relatório de investimentos com impressão, PDF e Excel/CSV.
- Configurações completas: temas, largura, menu compacto, abas visíveis, categorias, Base On/Off e salvamento automático.
- Carteira de cartões personalizáveis, perfil com foto e gerenciamento de usuários.
- Seletor de período com calendário de meses, ano inteiro e navegação entre anos.
- API protegida para conexão com outros sistemas.

## API

Defina `FINANCE_API_KEY` no arquivo `.env.local` e envie a chave no cabeçalho `x-api-key`.

- `GET /api/v1/summary`
- `GET /api/v1/entries`
- `GET /api/v1/investments`

Exemplo:

```bash
curl -H "x-api-key: SUA_CHAVE" http://localhost:3000/api/v1/summary
```

As integrações Google OAuth exigem `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`. WhatsApp e e-mail usam os dados informados dentro de Configurações.
