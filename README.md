
<p align="center">
  <h1 align="center">📝 Blog Post Management System using Sequelize ORM</h1>
</p>

<p align="center">
  <h3 align="center">Full Stack Blog App built with Node.js, Express.js, MySQL & Sequelize ORM</h3>
</p>

<p align="center">
  Create Blogs, View Posts & Add Comments using MVC Architecture with MySQL Database
</p>

<p align="center">
  <a href="https://github.com/your-username">
    <img src="https://img.shields.io/badge/Author-Yashav%20Shukla-181717?style=for-the-badge&logo=github" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white" />
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express,mysql,javascript,git,github,vscode" />
</p>

---

## 📖 Overview

This project is a **Blog Post Management System** built using **Node.js, Express.js, MySQL, and Sequelize ORM** following MVC Architecture.

It allows users to:

- 📝 Create blog posts (title, author, content)
- 📚 View all blogs
- 💬 Add comments on blogs
- 🗄️ Store data in MySQL database
- ⚡ Handle relationships using Sequelize ORM

---

## ✨ Features

- 📝 Create Blog Posts
- 📚 View All Blogs
- 💬 Add Comments per Blog
- 🔗 One-to-Many Relationship (Blog → Comments)
- 🧠 MVC Architecture
- ⚡ RESTful APIs
- 🎨 Clean Responsive UI
- 🗄️ MySQL Database Integration
- 📦 Sequelize ORM

---

## 🛠 Tech Stack

| Technology    | Purpose              |
| ------------- | -------------------- |
| Node.js       | Runtime Environment  |
| Express.js    | Backend Framework    |
| MySQL         | Database             |
| Sequelize ORM | ORM Layer            |
| HTML/CSS/JS   | Frontend             |
| Git & GitHub  | Version Control      |

---

## 📁 Project Structure

```text
blog-post-management-app/
│
├── assets/
│   └── screenshots/
│       ├── main_page.png
│       ├── blogs_in_db.png
│       ├── comments_in_db.png
│
├── controllers/
│   ├── blogController.js
│   └── commentController.js
│
├── models/
│   ├── Blog.js
│   ├── Comment.js
│   └── index.js
│
├── routes/
│   ├── blogRoutes.js
│   └── commentRoutes.js
│
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── utils/
│   └── db.js
│
├── app.js
└── package.json
````

---

## 🔗 Database Relationships

### Blog → Comments (One-to-Many)

```javascript
Blog.hasMany(Comment);
Comment.belongsTo(Blog);
```

### Foreign Key

```text
Comment.BlogId → Blog.id
```

---

## 🗄️ Database Setup

```sql
CREATE DATABASE blog_db;
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/blog-post-management-app.git
cd blog-post-management-app
```

---

### Install Dependencies

```bash
npm install
```

---

### Run Project

```bash
npx nodemon app.js
```

---

### Open in Browser

```text
http://localhost:3000
```

---

## 📡 API Endpoints

### 📝 Blogs

```http
POST /api/blogs
GET /api/blogs
```

### 💬 Comments

```http
POST /api/comments
GET /api/comments/:blogId
```

---

## 📸 Project Screenshots

### 🏠 Main Page

![Main Page](assets/screenshots/main_page.png)

---

### 📚 Blogs Stored in Database

![Blogs DB](assets/screenshots/blogs_in_db.png)

---

### 💬 Comments Stored in Database

![Comments DB](assets/screenshots/comments_in_db.png)

---

## 🎯 Features Implemented

### ✅ Blog Management

* Create blog
* View blogs

### ✅ Comment System

* Add comments per blog
* Fetch comments dynamically

### ✅ Backend

* Express REST APIs
* Sequelize ORM
* MVC structure

### ✅ Frontend

* Responsive UI
* Dynamic rendering using JS

---

## 🚀 Future Improvements

* 🔐 User Authentication (JWT)
* ✏️ Edit/Delete Blogs
* ❤️ Like System
* 🖼 Image Upload for Blogs
* ☁️ Deployment (Render/Railway)
* 🔍 Search Blogs

---

## 👨‍💻 Author

<p align="center">
  <a href="https://github.com/yashav-shukla">
    <img src="https://skillicons.dev/icons?i=github" />
  </a>
</p>

<p align="center">
  <b>Yashav Shukla</b>
</p>

<p align="center">
  Backend Developer | Node.js | Express.js | MySQL | Sequelize
</p>

---

## ⭐ Support

If you found this project useful:

⭐ Star the repository

🍴 Fork the repository

📢 Share with others

---

<p align="center">
Made with ❤️ using Node.js, Express.js, MySQL & Sequelize ORM
</p>

<p align="center">
Happy Coding 🚀
</p>



