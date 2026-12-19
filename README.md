# SheetAPI

O **SheetAPI** é um projeto em desenvolvimento para conectar arquivos do Google Drive a ferramentas de Business Intelligence. A proposta é disponibilizar dados de arquivos por meio de endpoints, para que ferramentas como o Power BI possam consumi-los sem depender de um gateway local.

## Estado atual

O protótipo já inclui autenticação com Google, solicitação de acesso de leitura ao Drive e uma estrutura de banco para conexões, entidades e endpoints. A sincronização de arquivos e a publicação de endpoints de dados para consumo pelo Power BI ainda estão em desenvolvimento; portanto, o fluxo completo descrito na proposta ainda não está disponível.

## Tecnologias

- Next.js 15 e React 19
- TypeScript e tRPC
- PostgreSQL com Drizzle ORM
- Auth.js/NextAuth com provedor Google
- Google Drive API

## Executar localmente

Você precisará de Node.js, npm e uma instância PostgreSQL.

1. Instale as dependências:

   ```sh
   npm install
   ```

2. Crie um arquivo `.env` na raiz do projeto e configure as variáveis:

   ```env
   AUTH_SECRET=
   AUTH_GOOGLE_ID=
   AUTH_GOOGLE_SECRET=
   DATABASE_URL=postgresql://usuario:senha@localhost:5432/sheetapi
   ```

   Configure também as credenciais OAuth do Google para o ambiente local. Não compartilhe nem versione valores secretos.

3. Prepare o schema do banco e inicie a aplicação:

   ```sh
   npm run db:push
   npm run dev
   ```

4. Acesse [http://localhost:3000](http://localhost:3000) e entre com uma conta Google autorizada.

## Próximos passos

- Conectar arquivos e pastas do Drive às entidades configuradas.
- Implementar a publicação e autenticação dos endpoints para ferramentas de BI.
- Completar a sincronização e atualização dos dados consumidos.