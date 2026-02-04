💰 FamilyExpenseControl
=================

> A Full Stack Household Expense Management System built with .NET 9 and React 19.

📖 About
--------

**FamilyExpenseControl** is a technical assessment project designed to demonstrate Full Stack development capabilities. It provides a robust system for managing household finances, tracking expenses and incomes per person and category.

The project emphasizes **code quality, separation of concerns**, and strict adherence to **business rules**. It separates the backend (Web API) and frontend (SPA) into distinct layers, utilizing modern practices like Clean Architecture principles on the backend and Component-based architecture on the frontend.

* * * * *

📸 Screenshots
--------------
<div style="display: flex; gap: 10px;"> 
<img width="49%" height="1230" alt="Dashboard Overview" src="https://github.com/user-attachments/assets/9e31ecb6-687a-4a7b-b667-38be1047357f" />
<img width="49%" height="1227" alt="People Management" src="https://github.com/user-attachments/assets/3cbff285-e7f2-4697-a718-9e22bc7e574b" />
<img width="49%" height="1229" alt="Categories" src="https://github.com/user-attachments/assets/8c2420f2-05ea-4057-92c8-cb99cbc5c1df" />
<img width="49%" height="1238" alt="Transaction Form" src="https://github.com/user-attachments/assets/a086e71e-7591-42cf-8363-e94f96f51c9e" />
</div>

* * * * *

🧩 System Design & Architecture
-------------------------------

### 1\. Database Schema (ER Diagram)

The system utilizes **SQLite** for persistence. The relationships ensure data integrity, including cascade deletion for People and their Transactions.


```mermaid
erDiagram
    PESSOA ||--o{ TRANSACAO : "has many"
    CATEGORIA ||--o{ TRANSACAO : "categorizes"

    PESSOA {
        int Id PK
        string Nome
        int Idade
    }

    CATEGORIA {
        int Id PK
        string Descricao
        int Finalidade "0=Expense, 1=Income, 2=Both"
    }

    TRANSACAO {
        int Id PK
        string Descricao
        decimal Valor
        int Tipo "0=Expense, 1=Income"
        int PessoaId FK
        int CategoriaId FK
    }
```

### 2\. Transaction Flow (Business Logic)

This sequence diagram illustrates the validation pipeline when creating a new transaction, ensuring all business rules (Age restriction & Category compatibility) are met before persistence.

```mermaid
sequenceDiagram
    autonumber
    participant Client as Frontend (React)
    participant API as TransactionsController
    participant Service as TransacaoService
    participant DB as AppDbContext (SQLite)

    Client->>API: POST /api/transacoes (DTO)
    API->>Service: CreateAsync(dto)

    rect rgb(20, 20, 30)
        note right of Service: Business Rule Validation

        Service->>DB: FindAsync(PessoaId)
        DB-->>Service: Returns Person

        Service->>DB: FindAsync(CategoriaId)
        DB-->>Service: Returns Category

        alt Person Age < 18 AND Type is Income
            Service--xClient: Throw InvalidOperationException ("Minors cannot have Income")
        else Transaction Type mismatches Category Purpose
            Service--xClient: Throw InvalidOperationException ("Category incompatibility")
        else Validation Passed
            Service->>DB: Add(Transacao)
            Service->>DB: SaveChangesAsync()
            DB-->>Service: Success
        end
    end

    Service-->>API: Returns Created Transaction
    API-->>Client: HTTP 200 OK

```

* * * * *

✨ Features
----------

### 👤 People Management

-   Full CRUD (Create, Read, Update, Delete).

-   **Cascade Delete:** Removing a person automatically removes all their associated transactions.

-   Age validation.

### 🏷️ Category Management

-   Create and List categories.

-   **Purpose Definition:** Categories are flagged as *Expense*, *Income*, or *Both*.

### 💸 Transaction Control

-   Register financial movements linking a Person and a Category.

-   **Age Restriction Rule:** Users under 18 years old can only register **Expenses**, not Incomes.

-   **Consistency Rule:** Transactions cannot be registered if the Category type conflicts with the Transaction type (e.g., trying to register an "Expense" in a "Salary" category).

### 📊 Financial Reports

-   **Totals by Person:** Aggregated view of Incomes, Expenses, and Net Balance per user.

-   **Totals by Category (Optional Requirement):** Aggregated view of financial flow per category.

-   **General Summary:** Global totals for the entire household.

* * * * *

🛠 Tech Stack
-------------

### Backend

-   **Framework:** .NET 9 (C#)

-   **ORM:** Entity Framework Core

-   **Database:** SQLite

-   **Documentation:** Swagger/OpenAPI

-   **Architecture:** Layered Architecture (Controllers -> Services -> Repositories/DbSets)

### Frontend

-   **Library:** React 19

-   **Language:** TypeScript

-   **Build Tool:** Vite

-   **Styling:** Tailwind CSS

-   **State/Forms:** React Hook Form

-   **UX:** Sonner (Toast Notifications), Lucide React (Icons)

* * * * *

⚙️ Installation & Run
---------------------

### Prerequisites

-   **Node.js** (v18 or higher)

-   **.NET SDK** (v9.0)

### 🚀 Easy Start (Recommended)

This project is configured to run both Frontend and Backend concurrently with a single command from the root directory.

1.  **Clone the repository:**

    Bash

    ```
    git clone https://github.com/YOUR_USERNAME/ExpenseControl.git
    cd ExpenseControl

    ```

2.  **Install dependencies:**

    Bash

    ```
    # Install root dependencies
    npm install

    # Install frontend dependencies
    cd expense-control-web
    npm install
    cd ..

    ```

3.  **Run everything:** From the root folder, run:

    Bash

    ```
    npm run dev

    ```

    *This will start the API on `http://localhost:5123` and the Web App on `http://localhost:5173`.*

### 🐢 Manual Start

If you prefer running terminals separately:

**Backend:**

Bash

```
cd ExpenseControl.API
dotnet run

```

**Frontend:**

Bash

```
cd expense-control-web
npm run dev

```

* * * * *

🧪 Testing the API
------------------

Once the backend is running, you can access the full Swagger documentation to test endpoints directly:

-   **Swagger UI:** `http://localhost:5123/swagger`

* * * * *

📝 License
----------

This project was developed for a technical assessment. All business logic refers to the test specifications.
