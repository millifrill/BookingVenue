# BookingVenue

BookingVenue is a web app for booking venues for meetings, parties and hobbies. It offers handpicked venues in seven cities, bookable by the hour.

## Tech stack

**Frontend**: `React`, `TypeScript`, `Vite`, `React Bootstrap`, `CSS Modules`

**Backend**: `Express`, `TypeScript`, `Prisma`, `PostgreSQL`

**Testing**: `Cypress`, `Cucumber`

**Docker**: `Docker`, `Docker Compose`

## Requirements

You can run the project either with `Docker` or with `npm`. Choose one of the options and make sure you have its requirements installed. If not, click the links to download and install them.

### Option 1: Docker - to run the app quickly

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

Frontend, backend and database all run in containers, so nothing else needs to be installed.

### Option 2: For local development (npm run dev)

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)

## Project setup

### Clone the repository

```bash
git clone https://github.com/millifrill/BookingVenue.git
cd BookingVenue
```

### Environment variables

- Create your own `.env` file(s) by copying the `.env.example` in the project root and backend folder and fill in the values.
- In `backend/.env` use your existing Postgres user and password that you created when you installed PostgreSQL. Choose any name for the database name. You will create the database in a later step.

If you choose to use Docker you only need the root `.env`.

## Run the app with Docker

```bash
docker compose up --build
```

Open http://localhost:80/ with your browser to see the result.

## Run the app in development (npm run dev)

### Create a database, tables and seed data

- Replace `johndoe` with your Postgres user and `mydb` with the database name you chose in `backend/.env`.
- Run the commands in this order.

```bash
createdb -U johndoe mydb
psql -U johndoe -d mydb -f backend/database/schema.sql
psql -U johndoe -d mydb -f backend/database/init.sql
```

### Install dependencies (frontend and backend)

```bash
npm install
cd backend
npm install
```

### Generate Prisma

```bash
npx prisma generate
```

### Start the app

For frontend in one terminal (from the project root):

```bash
npm run dev
```

For backend in another terminal:

```bash
cd backend
npm run dev
```

Open http://127.0.0.1:5173/ or http://localhost:5173/ with your browser to see the result.

## Testing

### Run Cypress component tests

```bash
npm run test:component
```

### Run Cypress E2E tests

```bash
npm run test:e2e
```

### Run Cypress component and E2E tests at the same time

```bash
npm run test
```
