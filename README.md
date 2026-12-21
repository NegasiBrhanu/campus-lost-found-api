
# Campus Lost & Found API

## About
A RESTful API that helps university students report,
find, and claim lost and found items on campus.

## Technologies
- Node.js
- Express.js
- JavaScript
- dotenv

## Features
- Create lost and found reports.
- View all reported items.
- Search using type and status filters.
- View an individual item.
- Update item details.
- Claim an open item.
- Delete an item.
- Request logging and validation middleware.
- Centralized error handling.

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project:

```bash
cd campus-lost-found-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000
DEMO_ROLE=student
```

Start development:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/items | Get all items |
| GET | /api/items/:id | Get one item |
| POST | /api/items | Create item |
| PATCH | /api/items/:id | Update item |
| PATCH | /api/items/:id/claim | Claim item |
| DELETE | /api/items/:id | Delete item |

## Business Rules
- New items have open status.
- Item type must be lost or found.
- Only open items can be claimed.
- Already claimed items cannot be claimed again.
- Invalid input returns 400.
- Missing items return 404.
- Repeated claims return 409.
- DELETE requires the demonstration admin role.

## Middleware
- Request logger
- JSON parser
- Item validation
- Demo DELETE guard
- Central error handler

## Limitations
- Data is stored in memory and resets when the server restarts.
- The demo role is not real authentication.

## Author
Your Name
