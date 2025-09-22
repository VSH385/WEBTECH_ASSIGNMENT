# Contacts CRUD App (Node + Express + MySQL)

## Setup
1. Install Node.js (v16+ recommended).
2. Clone or copy project, then run: `npm install`
3. Create a database in MySQL: `CREATE DATABASE assignment_db;`
4. Create a `.env` file in the project root with:
```
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=assignment_db
PORT=3000
```
5. Start the server: `npm run start`
6. Initialize table (one-time): open `http://localhost:3000/init` in browser or use curl.
7. Use endpoints:
- `POST /contacts` JSON body `{ "name":"Alice", "email":"a@example.com", "phone":"123" }`
- `GET /contacts`
- `GET /contacts/:id`
- `PUT /contacts/:id`
- `DELETE /contacts/:id`

## SQL table schema
```
CREATE TABLE contacts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(200) UNIQUE,
  phone VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
