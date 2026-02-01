# SheetAPI

## Descrição
O **SheetAPI** é uma infraestrutura de dados desenvolvida para automatizar a ponte entre o Google Drive e ferramentas de Business Intelligence (BI). O objetivo central é transformar pastas e arquivos de nuvem em endpoints de API seguros, eliminando a necessidade de Gateways locais para a atualização de dados no Power BI.

## Stack Tecnológica
A aplicação utiliza a **T3 Stack** para garantir segurança de tipos e performance:
* **Framework:** [Next.js](https://nextjs.org/) (App Router).
* **Banco de Dados:** [Supabase](https://supabase.com/) (PostgreSQL).
* **Infraestrutura Cloud:** [Google Cloud Platform](https://cloud.google.com/).
* **ORM:** Drizzle ORM.
* **Autenticação:** NextAuth.js (Google Provider).
* **Estilização:** Tailwind CSS.

## Funcionalidades
* **Conector Automatizado:** Sincronização direta entre Google Drive e Power BI.
* **Gestão de Tokens:** Renovação automática de `refresh_tokens` para persistência de acesso.
* **Endpoints Dinâmicos:** Geração de rotas de API para consumo imediato de arquivos Excel/CSV.
* **Segurança de Tipos:** Implementação integral em TypeScript.

## Configuração do Ambiente
Para rodar o projeto localmente, configure o arquivo `.env` com as seguintes variáveis:

```env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=