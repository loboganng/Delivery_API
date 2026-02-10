# **Delivery_API** — Full-Stack Delivery Management API

**Delivery_API** is a production-ready REST API built with **Node.js**, **Express**, and **TypeScript**. Features JWT multi-role authentication (admin and client), delivery status tracking, and comprehensive logging. Perfect showcase of scalable backend development patterns.

[![Node.js](https://img.shields.io/badge/Node.js-v20-green?style=flat&logo=node.js)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-4.x-red?style=flat&logo=express)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-purple?style=flat&logo=postgresql)](https://www.postgresql.org/)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Prerequisites](#prerequisites)

## **Features**

- **JWT Multi-Role Authentication**: Role-based permissions for admin and client.
- **Full CRUD**: Deliveries with status tracking (pending, in transit, delivered).
- **Robust Validation**: Zod schemas with custom error messages and type safety.
- **Database**: Prisma ORM + PostgreSQL (optimized schema, migrations).
- **Containerization**: Docker and docker-compose for local/cloud deployment.
- **Unit Tests**: Jest with high coverage and realistic mocks.
- **Production Patterns**: Custom middleware, global error handling, rate limiting.

## **Tech Stack**

| Backend | Database | DevOps | Testing |
|---------|----------|--------|---------|
| **Node.js, Express, TypeScript** | **Prisma + PostgreSQL** | **Docker** | **Jest** |
| **Zod (Validation)** | | **ESLint** | |

## **Quick Start**

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- PostgreSQL (via Docker)

### 1. Clone & Install
````bash
git clone https://github.com/yourusername/Delivery_API.git
cd Delivery_API
npm install
````
### 2. Database setup
Prisma migration
````bash
npx prisma migrate dev
npx prisma generate
````

### 3. Docker
````bash
docker-compose up -d
````

### 4. Run server
````bash
npm run dev  # http://localhost:3333
# or
npm run test  # Tests
npm run lint  # Code quality
````
