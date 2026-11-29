# 🔍 Lost & Found Management System

A Java and MySQL-based Lost & Found Management System designed to help users report missing items, report found items, and claim their belongings.

The project aims to make the process of finding lost belongings easier, faster, and more organized.

## 📌 Project Overview

The Lost & Found Management System provides a simple platform where users can register themselves, report lost or found items, and submit claims for items they believe belong to them.

It uses Java for application logic and MySQL as the database, with JDBC for database connectivity.

## ✨ Features

- **User Registration** – Register users with their name, phone number, and email.
- **Report Lost Items** – Submit details of missing belongings.
- **Report Found Items** – Report items found around a location.
- **Claim Items** – Submit proof of ownership for a lost item.
- **Database Connectivity** – Store user, item, and claim information in MySQL.
- **Object-Oriented Programming** – Uses classes, inheritance, abstraction, and polymorphism.

## 🛠️ Technologies Used

- **Programming Language:** Java
- **Database:** MySQL
- **Database Connectivity:** JDBC
- **IDE:** IntelliJ IDEA
- **Database Connector:** MySQL Connector/J

## 📂 Project Structure

```text
Lost-Found/
│
├── src/
│   ├── Main.java
│   ├── User.java
│   ├── Item.java
│   ├── LostItem.java
│   ├── FoundItem.java
│   ├── Claim.java
│   ├── DAO.java
│   ├── ItemManager.java
│   ├── ClaimManager.java
│   └── AdminPanel.java
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY-NAME.git
```

### 2. Open the Project

Open the project in IntelliJ IDEA or your preferred Java IDE.

### 3. Set Up MySQL

Create the database:

```sql
CREATE DATABASE lost_found;
USE lost_found;
```

Create the tables expected by the Java DAO layer. The following is a suggested starting schema; adjust it if your existing database uses different column definitions.

```sql
CREATE TABLE user (
    userId INT AUTO_INCREMENT PRIMARY KEY,
    userName VARCHAR(100),
    phNo VARCHAR(20),
    email VARCHAR(100),
    role VARCHAR(30)
);

CREATE TABLE item (
    itemId INT AUTO_INCREMENT PRIMARY KEY,
    itemName VARCHAR(150),
    description TEXT,
    color VARCHAR(50),
    category VARCHAR(100),
    userId INT,
    location VARCHAR(200),
    FOREIGN KEY (userId) REFERENCES user(userId)
);

CREATE TABLE claim (
    claimId INT AUTO_INCREMENT PRIMARY KEY,
    proof TEXT,
    userId INT,
    itemName VARCHAR(150),
    location VARCHAR(200),
    status VARCHAR(30),
    FOREIGN KEY (userId) REFERENCES user(userId)
);
```

### 4. Configure Database Connectivity

Update the database connection details in `DAO.java`:

```java
private String url = "jdbc:mysql://localhost:3306/lost_found";
private String userName = "your_mysql_username";
private String password = "your_mysql_password";
```

Add MySQL Connector/J to your project dependencies.

**Important:** Never upload real database passwords or credentials to GitHub.

### 5. Run the Project

Run `Main.java` from your IDE.

Make sure your Java version supports the main method declaration, or use:

```java
public static void main(String[] args)
```

## 🔄 Application Workflow

1. Register as a user.
2. Report a missing item or a found item.
3. Submit item details such as name, description, color, category, and location.
4. Submit a claim with proof of ownership.
5. Store the information in the MySQL database.

## 🚀 Future Enhancements

- Develop a responsive frontend using HTML, CSS, and JavaScript.
- Add Light Mode, Dark Mode, and System theme support.
- Implement user login and authentication.
- Add an advanced search and filter system.
- Develop a complete admin dashboard.
- Enable image uploads for lost and found items.
- Connect the frontend to Java REST APIs.

## 🎯 Project Objective

The main objective of this project is to develop a simple and organized system that connects people who have lost their belongings with people who have found them.

## 👨‍💻 Author

**Your Name**

GitHub: [Your GitHub Profile](https://github.com/YOUR-USERNAME)

---

⭐ If you find this project useful, consider giving it a star!
