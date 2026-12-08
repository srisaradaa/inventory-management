# Inventory Management

A full-stack inventory tracking web app for managing product stock. Staff can add, edit, delete and search products from a single-page interface.

**Live demo:** [inventory-management-yo4y.netlify.app](https://inventory-management-yo4y.netlify.app)
*(The backend runs on a free tier and may take up to a minute to wake up on the first load.)*

![screenshot](docs/screenshot.png)

## Features

- View all products in a table
- Add and edit products through a popup form with validation
- Delete products with a confirmation dialog
- Search products by name (case-insensitive, partial match)

## Tech Stack

**Backend:** Java 17, Spring Boot, Spring Data JPA, PostgreSQL (Neon), Maven, Docker
**Frontend:** React, Vite, Tailwind CSS, React Hook Form, Axios
**Deployment:** Render (backend), Netlify (frontend)

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products, or search with `?name=` |
| GET | `/api/products/{id}` | Get one product |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/{id}` | Update a product |
| DELETE | `/api/products/{id}` | Delete a product |

## Running Locally

**Backend** (requires Java 17 and a PostgreSQL database)

Set these environment variables, then run the app:

```
DB_URL=jdbc:postgresql://<host>/<database>
DB_USERNAME=<username>
DB_PASSWORD=<password>
FRONTEND_URL=http://localhost:5173
```

```
cd inventory-management-sb
./mvnw spring-boot:run
```

**Frontend** (requires Node.js)

Create `inventory-management-react/.env`:

```
VITE_BACKEND_URL=http://localhost:8080/api/products
```

```
cd inventory-management-react
npm install
npm run dev
```

The app runs at `http://localhost:5173`.
