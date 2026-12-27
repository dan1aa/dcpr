# About
This is small `NestJS + React.js + Next.js + PostgreSQL` project, the purpose is to show `Docker` configuration. The `api` and `web` folders contains api and interface, were written just for example.

## Init
To start the project:
- Run `npm run start:dev` inside `/api`
- Run `npm run dev` inside `/web`
- Configure `.env` file with `DATABASE_URL`, `PORT` and `CORS_ORIGIN`

## Docker
Docker is fully configured
- `Dockerfile` in `/api` and `/web`
- `docker-compose.yaml` with standart `postgresql` build 

## DB
Don't forget to run `schema.sql` and `seed.sql` scripts, before using, so the DB is not empty
