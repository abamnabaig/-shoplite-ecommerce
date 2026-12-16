# ShopLite – Full-Stack E-Commerce Application

## Project Overview
ShopLite is a full-stack e-commerce application developed as part of the Web Engineering assignment. It allows users to browse products, search and filter products, view product details, and manage a shopping cart.

## Technologies Used

### Frontend
- React 18
- React Router DOM
- Redux Toolkit
- Axios
- Vite

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg (PostgreSQL client)

### Testing
- Vitest
- jsdom

## Main Features

### Part A – Product Listing API
- REST API for managing products.
- Create, read, update and delete products.
- Search products by title.
- Filter products by category and price.
- Sort products by price and rating.
- Pagination.
- Retrieve available product categories.
- Input validation and error handling.
- PostgreSQL database with seeded product data.

### Part B – React Frontend
- Product listing page.
- Product details page.
- Search and filtering.
- Sorting and pagination.
- API integration using Axios.
- React Router navigation.
- Loading and error handling.

### Part C – Shopping Cart
- Redux Toolkit cart management.
- Add and remove products.
- Increase and decrease quantities.
- Stock limit handling.
- Coupon codes:
  - WEB10 – 10% discount
  - SEM5 – 15% discount
- Cart subtotal, discount and total calculations.
- Cart persistence using localStorage.

## Project Structure

- `client/` – React frontend
- `server/` – Express backend
- `server/config/` – Database configuration
- `server/controllers/` – API controllers
- `server/models/` – Database models
- `server/routes/` – API routes
- `server/scripts/` – Database seed script
- `server/requests.http` – API testing requests

## Installation and Setup

### 1. Clone the repository
```bash
git clone https://github.com/abamnabaig/Redux_Toolkit_cart.git
cd shoplite-complete
```

### 2. Backend setup
```bash
cd server
npm install
```

Create a `.env` file using `.env.example` as a reference and add your PostgreSQL database connection string and port.

Run the database seed script:
```bash
npm run seed
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:
```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Testing

Run frontend tests:
```bash
cd client
npm test
```

The Redux Toolkit cart test suite contains 9 tests covering cart operations, quantity handling, coupons, selectors and totals.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| GET | `/api/categories` | Get categories |

## Conclusion

ShopLite demonstrates the development of a full-stack e-commerce application using React, Redux Toolkit, Express and PostgreSQL. It combines REST API development, frontend integration and shopping cart state management.