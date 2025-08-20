import React, { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

export interface Expense {
  id: number;
  title: string;
  amount: number;
  date: string;
}

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // Add Expense Function
  const addExpense = (expense: Expense) => {
    setExpenses((prevExpenses) => [...prevExpenses, expense]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Expense Tracker</h1>

      {/* Form to add expense */}
      <ExpenseForm onAddExpense={addExpense} />

      {/* Expense List */}
      <ExpenseList expenses={expenses} />
    </div>
  );
};

export default App;
