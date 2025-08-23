# E-Commerce Backend with Express.js, PostgreSQL, and Sequelize

## Overview

This project implements a **backend application for an e-commerce system** using **Express.js**, **PostgreSQL**, and **Sequelize ORM**. It provides a fully functional REST API to manage users, products, categories, orders, and carts.  

The backend handles database interactions, enforces relationships, and allows CRUD operations for core e-commerce functionality.

## Technologies Used

- **Node.js** & **Express.js** – Server-side runtime and framework  
- **PostgreSQL** – Relational database management system  
- **Sequelize ORM** – Object Relational Mapper for defining models, associations, and migrations  
- **dotenv** – Environment variable management  
- **Nodemon** – Development server auto-reload  

## Database Schema

The backend implements the following tables:

### Users
| Column       | Type    |
|--------------|---------|
| id           | integer |
| first_name   | text    |
| last_name    | text    |
| phone_number | text    |

### Address
| Column | Type    |
|--------|---------|
| id     | integer |
| name   | text    |
| user_id | integer |

### Product
| Column       | Type    |
|--------------|---------|
| id           | integer |
| name         | text    |
| description  | text    |
| price        | integer |
| category_id  | integer |
| quantity     | integer |

### Product_Images
| Column     | Type    |
|------------|---------|
| id         | integer |
| image      | text    |
| product_id | integer |

### Orders
| Column  | Type    |
|---------|---------|
| id      | integer |
| user_id | integer |

### Order_Items
| Column     | Type    |
|------------|---------|
| id         | integer |
| product_id | integer |
| order_id   | integer |
| quantity   | integer |

### Cart
| Column     | Type    |
|------------|---------|
| id         | integer |
| product_id | integer |
| user_id    | integer |
| quantity   | integer |

### Category
| Column | Type    |
|--------|---------|
| id     | integer |
| name   | text    |

---

## Relationships 

1. A product can have many product images.  
2. A category can have many products.  
3. A user can have many addresses.  
4. A user can place many orders.  
5. An order can have many order items.  
6. An order item belongs to one product.  
7. A user can add many products to their cart.  

## Project Structure

backend/
│\
├── models/ # Sequelize models\
├── migrations/ # Database migration files\
├── controllers/ # API logic for CRUD operations\
├── routes/ # API routes\
├── config/ # Database configuration\
├── app.js \
├── package.json \
└── README.md \

## API Endpoints
### Users
- POST /users – Create a new user
- GET /users – Fetch all users
- PUT /users/:id – Update a user
- DELETE /users/:id – Delete a user

### Products
- POST /products – Create a new product
- GET /products – Fetch all products
- PUT /products/:id – Update a product
- DELETE /products/:id – Delete a product

### Orders
- POST /orders – Create a new order
- GET /orders – Fetch all orders
- PUT /orders/:id – Update an order
- DELETE /orders/:id – Delete an order

### Cart
- POST /cart-item – Add a product to cart
- GET /cart-item/:user_id – Fetch user cart items
- PUT /cart-item/:id – Update cart item quantity
- DELETE /cart-item/:id – Remove item from cart

## Features
- Full CRUD functionality for Users, Products, Orders, Cart
- Sequelize models and migrations with proper foreign key relationships
- REST API endpoints with validation and error handling
- Ready for integration with a frontend application