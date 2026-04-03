# Zorvyn Fintech Dashboard

A modern, responsive **fintech dashboard** built using React, designed to help users track, analyze, and understand their financial activity through intuitive UI and interactive data visualizations.

---

##  Overview

Zorvyn Fintech Dashboard provides a clean and structured interface for:

* Viewing financial summaries
* Exploring transaction history
* Analyzing spending patterns
* Generating insights from financial data

This project focuses on **UI/UX quality, state management, and scalable frontend architecture**, simulating a real-world fintech product.

---

## Features

### Dashboard

* Financial summary cards (Balance, Income, Expenses)
* Interactive charts:

  * Balance trend (Line Chart)
  * Spending breakdown (Doughnut Chart)
* Recent transactions preview

###  Transactions

* Detailed transaction table
* Search and filtering (Income / Expense)
* CSV export functionality
* Role-based actions:

  * **Admin** → Add transactions
  * **Viewer** → Read-only access

### Insights

* Key financial metrics:

  * Highest spending category
  * Savings rate
  * Income vs Expense ratio
* Monthly income vs expense comparison (Bar Chart)
* Category-wise spending visualization

---

## State Management

Implemented using **Zustand** for simplicity and scalability.

Managed states:

* Transactions data
* Active page/section
* User role (Admin / Viewer)

---

## UI & Design

* Built with **Tailwind CSS (no global CSS)**
* Dark theme with modern fintech aesthetics
* Glassmorphism-inspired cards
* Fully responsive layout
* Clean typography and spacing

---

## Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **State Management:** Zustand
* **Charts:** Chart.js + react-chartjs-2
* **Utilities:** Intl API (currency formatting)

---

## Project Structure

```
src/
│
├── components/       # Reusable UI components
│   ├── Charts.jsx
│   └── Card.jsx
│
├── layout/           # Layout components
│   ├── Sidebar.jsx
│   └── Header.jsx
│
├── pages/            # Main pages
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   └── Insights.jsx
│
├── store/            # Zustand store
│   └── useStore.js
│
├── utils/            # Utility functions
│   └── format.js
│
├── App.jsx
└── main.jsx
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/zorvyn-fintech.git
cd zorvyn-fintech
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

### 4. Open in browser

```
http://localhost:5173
```

---

## Key Functionalities

### CSV Export

* Exports filtered transaction data into a downloadable `.csv` file

### Role-Based UI

* Toggle between:

  * **Admin** → Can add transactions
  * **Viewer** → Read-only

### Data Simulation

* Mock transactions generated dynamically for realistic data visualization

---

##  Assumptions

* No backend is used (frontend simulation only)
* Role-based access is handled on UI level
* Data persistence is not implemented (in-memory state)

---

## Future Enhancements

* LocalStorage / database persistence
* Edit & delete transactions
* Authentication system
* Advanced filters (date range, category)
* Pagination / virtualized table
* Dark / light theme toggle
* API integration

---

## Evaluation Focus

This project demonstrates:

* Clean component architecture
* Efficient state management
* UI/UX design thinking
* Data visualization handling
* Role-based interface behavior

---

## License

This project is for educational and evaluation purposes.

---

## Author

**Harish Adithyan**

---

## Final Note

This project is not just a dashboard — it reflects how a real fintech interface is structured, styled, and scaled in a production environment.
