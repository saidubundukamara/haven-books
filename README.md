# Haven Books API

A RESTful bookstore API built with Express.js, Neon DB (PostgreSQL), and Prisma ORM following clean architecture principles.

## Architecture

This project uses a layered architecture pattern:

- **Controllers** - Handle HTTP requests/responses
- **Services** - Business logic and validation
- **Repositories** - Database operations
- **Models** - Prisma schema definitions

## Project Structure

```
haven-books/
├── prisma/
│   └── schema.prisma         # Database schema
├── src/
│   ├── config/
│   │   └── database.js       # Prisma client
│   ├── controllers/
│   │   └── bookController.js # Request handlers
│   ├── middleware/
│   │   └── errorHandler.js   # Global error handling
│   ├── repositories/
│   │   └── bookRepository.js # Database layer
│   ├── routes/
│   │   └── bookRoutes.js     # Route definitions
│   ├── services/
│   │   └── bookService.js    # Business logic
│   └── server.js             # App entry point
├── .env                      # Environment variables
├── .gitignore
└── package.json
```

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database (Neon DB recommended)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Update the `.env` file with your Neon DB connection string:

```env
DATABASE_URL="postgresql://username:password@host/database?sslmode=require"
PORT=3000
```

To get your Neon DB connection string:
1. Go to [Neon Console](https://console.neon.tech)
2. Select your project
3. Copy the connection string from the dashboard

### 3. Generate Prisma Client

```bash
npm run db:generate
```

### 4. Run Database Migrations

```bash
npm run db:migrate
```

This will create the `Book` table in your database.

### 5. Start the Development Server

```bash
npm run dev
```

The API will be running at `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /health` - Check if API is running

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books (with optional filters) |
| GET | `/api/books/:id` | Get book by ID |
| POST | `/api/books` | Create new book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

### Query Parameters for GET /api/books

- `author` - Filter by author name (case-insensitive)
- `title` - Filter by title (case-insensitive)
- `minPrice` - Filter books with price >= minPrice
- `maxPrice` - Filter books with price <= maxPrice

## Example API Calls

### Create a Book

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5",
    "price": 15.99,
    "description": "A classic American novel",
    "stock": 10
  }'
```

### Get All Books

```bash
curl http://localhost:3000/api/books
```

### Get Books with Filters

```bash
curl "http://localhost:3000/api/books?author=Fitzgerald&minPrice=10&maxPrice=20"
```

### Get Book by ID

```bash
curl http://localhost:3000/api/books/{book-id}
```

### Update a Book

```bash
curl -X PUT http://localhost:3000/api/books/{book-id} \
  -H "Content-Type: application/json" \
  -d '{
    "stock": 5,
    "price": 14.99
  }'
```

### Delete a Book

```bash
curl -X DELETE http://localhost:3000/api/books/{book-id}
```

## Book Schema

```javascript
{
  "id": "uuid",           // Auto-generated
  "title": "string",      // Required
  "author": "string",     // Required
  "isbn": "string",       // Required, unique
  "price": "number",      // Required, must be positive
  "description": "string",// Optional
  "stock": "number",      // Default: 0, must be non-negative
  "createdAt": "datetime",// Auto-generated
  "updatedAt": "datetime" // Auto-updated
}
```

## Validation Rules

- **title**: Required, cannot be empty
- **author**: Required, cannot be empty
- **isbn**: Required, must be unique
- **price**: Required, must be a positive number
- **stock**: Optional, must be a non-negative integer (defaults to 0)
- **description**: Optional

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `409` - Conflict (duplicate ISBN)
- `500` - Internal Server Error

Error response format:
```json
{
  "error": "Error Type",
  "message": "Detailed error message"
}
```

## Database Management

### View Database in Prisma Studio

```bash
npm run db:studio
```

Opens a visual database browser at `http://localhost:5555`

### Create a New Migration

```bash
npm run db:migrate
```

## Available Scripts

- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm run db:generate` - Generate Prisma Client
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## Features

- ✅ Clean architecture with separation of concerns
- ✅ Repository pattern for database abstraction
- ✅ Service layer for business logic
- ✅ Comprehensive input validation
- ✅ Global error handling
- ✅ CORS enabled
- ✅ Query filtering support
- ✅ Proper HTTP status codes
- ✅ UUID-based IDs
- ✅ Timestamp tracking (createdAt, updatedAt)

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in your environment
2. Use a production-ready PostgreSQL database (Neon DB recommended)
3. Update the `DATABASE_URL` with your production credentials
4. Run migrations: `npm run db:migrate`
5. Start the server: `npm start`

## License

ISC
