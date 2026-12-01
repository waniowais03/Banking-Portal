# 🏦 Banking Portal

A full-stack digital banking application built with **Spring Boot, Spring Security, JWT, MySQL, and React + Vite**.

The portal brings common banking workflows into one web application, including user registration, authentication, account management, transaction PIN management, deposits, withdrawals, fund transfers, and transaction history.

> **Review 2:** The frontend has been refreshed with a consistent dark fintech interface, redesigned banking screens, improved navigation, and a new About Me page.

---

## ✨ Features

### 🔐 Authentication & Security
- User registration and login
- Spring Security authentication
- JWT-based authorization
- OTP/email verification functionality
- Password encoding
- Transaction PIN creation and update
- Protected banking endpoints
- Input validation and exception handling

### 🏦 Banking Operations
- Cash deposit
- Cash withdrawal
- Fund transfer
- Account balance management
- Transaction history
- Account details
- PIN creation and update
- Bank statement functionality

### 👤 Account Management
Users can view their personal and banking information, including account number, account type, available balance, branch information, IFSC information, and account status.

### 🙋 About Me — New in Review 2
- Education and career goal
- Technical skills
- Featured projects
- Instagram, LinkedIn, and GitHub links
- Navigation back to the Banking Portal

### 🎨 Review 2 UI/UX Improvements
- Consistent dark navy fintech theme
- Violet/blue accents and gradient treatments
- Updated typography, spacing, cards, borders, and buttons
- Redesigned Dashboard, Login, and Registration pages
- Refreshed Account and Transaction History screens
- Redesigned Deposit, Withdraw, Transfer, and PIN Management pages
- Dashboard navigation link to About Me
- Hover/entrance animations and responsive layouts

### 📧 OTP & Email
The backend includes OTP and email functionality using Spring Mail/SMTP.

### ⚠️ Error Handling
Custom exception handling covers cases such as account not found, unauthorized access, invalid amount, invalid PIN, insufficient balance, invalid/expired token, and other banking/API failures.

---

# 🛠️ Tech Stack

## Backend

| Technology | Purpose |
|---|---|
| Java 17 | Programming language |
| Spring Boot 3.3.1 | Backend framework |
| Spring Web | REST APIs |
| Spring Data JPA | Database access |
| Hibernate | ORM |
| Spring Security | Authentication & authorization |
| JWT | Token-based authorization |
| Spring Validation | Request validation |
| Spring Mail | Email/OTP |
| Spring Cache | Caching |
| Redis | Cache support |
| Caffeine Cache | Local caching |
| MySQL | Relational database |
| MapStruct | DTO/entity mapping |
| Lombok | Boilerplate reduction |
| Maven | Build & dependency management |

## Frontend

| Technology | Purpose |
|---|---|
| React | UI development |
| Vite | Development/build tool |
| JavaScript | Programming language |
| CSS | Styling and responsive layouts |
| npm | Package management |

---

# 📂 Project Structure

```text
Banking-Portal/
├── backend/
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   ├── Dockerfile
│   └── README.md
├── frontend/
│   ├── public/
│   ├── src/
│   ├── screenshots/
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
├── screenshots/
│   ├── Login.png
│   ├── Register.png
│   ├── Dashboard1.png
│   ├── Dashboard2.png
│   ├── Account.png
│   ├── Transaction_History.png
│   ├── Deposit.png
│   ├── Withdraw.png
│   ├── Transfer.png
│   ├── Pin_Management.png
│   └── About_Me.png
├── .gitignore
└── README.md
```

> The screenshot references in this README use the repository-root `screenshots/` folder, matching the screenshot paths prepared for Review 2.

---

# 🏗️ Architecture

```text
                 React + Vite Frontend
                          |
                     HTTP / REST
                          |
                 Spring Boot Backend
                          |
          +---------------+----------------+
          |               |                |
    Spring Security      JWT             MySQL
```

## Backend Architecture

The backend follows a layered Spring Boot architecture:

```text
Controller
    ↓
Service
    ↓
Repository
    ↓
MySQL Database
```

Additional components include entities, DTOs, mappers, exception handling, security, validation, caching, and OTP/email services.

- **Controller Layer:** handles HTTP requests and exposes REST endpoints.
- **Service Layer:** contains business logic for users, accounts, PIN validation, deposits, withdrawals, transfers, transactions, and OTP operations.
- **Repository Layer:** uses Spring Data JPA to communicate with MySQL.
- **Entity Layer:** represents database objects such as users, accounts, and transactions.
- **DTO Layer:** transfers request and response data.
- **Security Layer:** Spring Security and JWT protect secured endpoints.

---

# 💾 Database

The local database used by the backend is:

```text
bankingapp
```

The application uses **MySQL + JPA/Hibernate** for persistence.

Example local configuration:

```properties
server.port=8180
spring.datasource.url=jdbc:mysql://localhost:3306/bankingapp
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

> Never commit real database credentials to GitHub.

---

# 🔐 Security

The project uses:
- Spring Security
- JWT authentication and Bearer token authorization
- Password encoding
- Transaction PIN validation
- OTP verification functionality
- Protected REST endpoints
- Input validation

Keep MySQL passwords, email/app passwords, JWT secrets, OTP HMAC secrets, idempotency secrets, API keys, and other private credentials out of source control. Use environment variables or private local configuration.

---

# 🔄 Authentication Flow

```text
User
  ↓
Registration
  ↓
Login
  ↓
Authentication / OTP functionality
  ↓
JWT Token
  ↓
Authenticated Dashboard
  ├── Account
  ├── Deposit
  ├── Withdraw
  ├── Transfer
  ├── Transactions
  └── PIN Management
```

# 💰 Banking Operation Flow

## Deposit

```text
User → Deposit Request → Authentication → Amount Validation
     → Update Account Balance → Create Transaction → Database
```

## Withdrawal

```text
User → Withdrawal Request → Authentication → PIN Validation
     → Balance Check → Withdraw Amount → Create Transaction → Database
```

## Fund Transfer

```text
Sender → Transfer Request → Authentication
       → Validate Sender and Receiver → Balance Check
       → Transfer Amount → Create Transaction Records → Database
```

---

# ⚙️ Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/waniowais03/Banking-Portal.git
cd Banking-Portal
```

## 2. Backend Setup

Navigate to the backend:

```bash
cd backend
```

Make sure MySQL is running and create the database:

```sql
CREATE DATABASE bankingapp;
```

Configure local application properties at:

```text
src/main/resources/application.properties
```

Use your own local database credentials and required secrets.

### Start Backend

From the `backend` directory:

```bash
./mvnw spring-boot:run
```

If PMD causes a build issue during development:

```bash
./mvnw spring-boot:run -Dpmd.skip=true
```

The backend is configured to run at:

```text
http://localhost:8180
```

### Backend Tests and Build

```bash
./mvnw test
./mvnw clean package
```

## 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Vite displays the local development URL. The address used during Review 2 testing was:

```text
http://localhost:5173
```

### Frontend Production Build

```bash
npm run build
npm run preview
```

---

# 📸 Application Screenshots — Review 2

The following images show the refreshed Review 2 interface. Screenshot filenames and capitalization must match the files in the repository's `screenshots/` folder.

## 🔐 Authentication

### Login
![Banking Portal Login](./screenshots/login.png)

### Registration
![Banking Portal Registration](./screenshots/register.png)

## 📊 Dashboard

### Dashboard — Balance and Navigation
![Banking Portal Dashboard](./screenshots/Dashboard1.png)

### Dashboard — Quick Actions and Account Summary
![Dashboard Quick Actions](./screenshots/Dashboard2.png)

## 👤 Account and Transactions

### Account Details
![Account Details](./screenshots/account.png)

### Transaction History
![Transaction History](./screenshots/Transaction_History.png)

## 💳 Banking Operations

### Deposit
![Deposit](./screenshots/Deposit.png)

### Withdraw
![Withdraw](./screenshots/Withdraw.png)

### Fund Transfer
![Fund Transfer](./screenshots/transfer.png)

### PIN Management
![PIN Management](./screenshots/Pin_Management.png)

## 🙋 About Me — New in Review 2

![About Me](./screenshots/About_Me.png)

---

# 🧪 Review 2 Verification

The following frontend checks were completed during Review 2:

- Vite production build completed successfully (93 modules transformed).
- Dashboard navigation to About Me was checked.
- About Me navigation back to Dashboard was checked.
- Instagram, LinkedIn, and GitHub links were checked.
- Login and Registration pages were opened.
- Account, Transactions, Deposit, Withdraw, Transfer, and PIN Management pages were opened and visually reviewed.

These checks document the frontend build and browser review. They are not a claim of independent security certification or production banking readiness.

---

# 📚 Documentation

Additional documentation is maintained in:

```text
backend/README.md
frontend/README.md
```

This root README provides an overview of the full-stack project.

---

# 🐳 Docker

The backend includes Docker-related configuration. Refer to the Docker files present in the repository for the supported container workflow.

---

# 📌 Important Notes

- Start the backend before testing frontend features that require API calls.
- Keep credentials and secrets outside the public repository.
- Do not commit real passwords, PINs, JWT secrets, API keys, or email credentials.
- When accessing the application from another device, `localhost` refers to that device; configure the backend host accordingly.
- Frontend and backend are maintained as separate applications in this repository.
- Ensure the screenshot filenames in `screenshots/` match the paths used above.

---

# 🎯 Project Purpose

This project demonstrates practical full-stack application development, including REST APIs, React, Spring Boot, Spring Security, JWT, MySQL, JPA/Hibernate, OTP/email functionality, account management, banking transactions, PIN management, exception handling, caching, and frontend/backend integration.

---

# 👨‍💻 Author

**Owais Wani**

- GitHub: https://github.com/waniowais03
- Repository: https://github.com/waniowais03/Banking-Portal

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

## 📜 License

This project is developed for educational and project purposes.
