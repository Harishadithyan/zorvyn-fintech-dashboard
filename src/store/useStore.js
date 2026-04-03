import { create } from "zustand";

// 🔥 generate mock data
const categories = [
  "Housing",
  "Food & Dining",
  "Transport",
  "Shopping",
  "Health",
  "Entertainment",
  "Salary",
  "Freelance",
];

function generateTransactions(count = 200) {
  const data = [];

  for (let i = 1; i <= count; i++) {
    const isIncome = Math.random() > 0.6;

    const type = isIncome ? "income" : "expense";
    const cat = isIncome
      ? Math.random() > 0.5
        ? "Salary"
        : "Freelance"
      : categories[Math.floor(Math.random() * 6)];

    const amount = isIncome
      ? Math.floor(Math.random() * 5000) + 1000
      : Math.floor(Math.random() * 500) + 50;

    const date = new Date(
      2025,
      Math.floor(Math.random() * 6),
      Math.floor(Math.random() * 28) + 1
    )
      .toISOString()
      .slice(0, 10);

    data.push({
      id: i,
      desc: cat,
      cat,
      type,
      amount,
      date,
    });
  }

  return data;
}

export const useStore = create((set) => ({
  activeSection: "dashboard",
  role: "admin",

  transactions: generateTransactions(200),

  setSection: (s) => set({ activeSection: s }),
  setRole: (r) => set({ role: r }),

  // 🔥 ADD TRANSACTION
  addTransaction: (tx) =>
    set((state) => ({
      transactions: [
        {
          id: Date.now(),
          ...tx,
        },
        ...state.transactions,
      ],
    })),
}));