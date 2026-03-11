export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  description: string;
  type: "income" | "expense";
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  { id: "1", name: "Salary", icon: "💰", color: "hsl(160, 84%, 39%)" },
  { id: "2", name: "Food", icon: "🍔", color: "hsl(38, 92%, 50%)" },
  { id: "3", name: "Transport", icon: "🚗", color: "hsl(217, 91%, 60%)" },
  { id: "4", name: "Rent", icon: "🏠", color: "hsl(280, 65%, 60%)" },
  { id: "5", name: "Shopping", icon: "🛍️", color: "hsl(340, 75%, 55%)" },
  { id: "6", name: "Freelance", icon: "💻", color: "hsl(190, 80%, 45%)" },
  { id: "7", name: "Entertainment", icon: "🎬", color: "hsl(30, 80%, 55%)" },
  { id: "8", name: "Utilities", icon: "⚡", color: "hsl(200, 60%, 50%)" },
];

export const transactions: Transaction[] = [
  { id: "1", amount: 5000, category: "Salary", date: "2026-03-01", description: "Monthly salary", type: "income" },
  { id: "2", amount: 1200, category: "Freelance", date: "2026-03-03", description: "Web design project", type: "income" },
  { id: "3", amount: 850, category: "Rent", date: "2026-03-05", description: "Monthly rent", type: "expense" },
  { id: "4", amount: 120, category: "Food", date: "2026-03-06", description: "Grocery shopping", type: "expense" },
  { id: "5", amount: 45, category: "Transport", date: "2026-03-07", description: "Gas refill", type: "expense" },
  { id: "6", amount: 200, category: "Shopping", date: "2026-03-08", description: "New headphones", type: "expense" },
  { id: "7", amount: 60, category: "Entertainment", date: "2026-03-09", description: "Movie tickets", type: "expense" },
  { id: "8", amount: 150, category: "Utilities", date: "2026-03-10", description: "Electric bill", type: "expense" },
  { id: "9", amount: 800, category: "Freelance", date: "2026-03-10", description: "Logo design", type: "income" },
  { id: "10", amount: 95, category: "Food", date: "2026-03-11", description: "Restaurant dinner", type: "expense" },
];

export const monthlyData = [
  { month: "Oct", income: 5500, expenses: 3200 },
  { month: "Nov", income: 6200, expenses: 3800 },
  { month: "Dec", income: 5800, expenses: 4500 },
  { month: "Jan", income: 6000, expenses: 3600 },
  { month: "Feb", income: 5400, expenses: 3100 },
  { month: "Mar", income: 7000, expenses: 1520 },
];

export const getTotalIncome = () => transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
export const getTotalExpenses = () => transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
export const getBalance = () => getTotalIncome() - getTotalExpenses();

export const getExpensesByCategory = () => {
  const expenses = transactions.filter(t => t.type === "expense");
  const grouped: Record<string, number> = {};
  expenses.forEach(t => {
    grouped[t.category] = (grouped[t.category] || 0) + t.amount;
  });
  return Object.entries(grouped).map(([category, amount]) => ({ category, amount }));
};

export const sampleBudget = 4000;

export const mysqlSchema = `
-- Database Schema for Personal Finance Tracker

CREATE DATABASE IF NOT EXISTS finance_tracker;
USE finance_tracker;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(50) NOT NULL,
  icon VARCHAR(10),
  color VARCHAR(30),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  category_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  type ENUM('income','expense') NOT NULL,
  description VARCHAR(255),
  transaction_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE budgets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  month DATE NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE(user_id, month)
);
`;

export const phpApiRoutes = `
// Example PHP API Routes (api/index.php)
// 
// POST   /api/auth/register     - Register new user
// POST   /api/auth/login        - Login user
// POST   /api/auth/logout       - Logout user
//
// GET    /api/transactions      - List all transactions
// POST   /api/transactions      - Create transaction
// PUT    /api/transactions/:id  - Update transaction
// DELETE /api/transactions/:id  - Delete transaction
//
// GET    /api/categories        - List categories
// POST   /api/categories        - Create category
// PUT    /api/categories/:id    - Update category
// DELETE /api/categories/:id    - Delete category
//
// GET    /api/budget/:month     - Get budget for month
// POST   /api/budget            - Set budget
//
// GET    /api/reports/summary   - Monthly summary
// GET    /api/reports/export    - Export CSV/PDF
`;

export const folderStructure = `
finance-tracker/
├── api/
│   ├── auth/
│   │   ├── register.php
│   │   ├── login.php
│   │   └── logout.php
│   ├── transactions/
│   │   ├── index.php
│   │   ├── create.php
│   │   ├── update.php
│   │   └── delete.php
│   ├── categories/
│   │   ├── index.php
│   │   ├── create.php
│   │   ├── update.php
│   │   └── delete.php
│   ├── budget/
│   │   ├── get.php
│   │   └── set.php
│   ├── reports/
│   │   ├── summary.php
│   │   └── export.php
│   └── config/
│       └── database.php
├── public/
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
├── src/ (React frontend)
└── database/
    └── schema.sql
`;
