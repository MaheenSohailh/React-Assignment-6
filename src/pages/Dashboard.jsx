import { useState } from "react";
import Navbar from "../components/Navbar";
import ExpenseList from "../components/ExpenseList";
import IncomeList from "../components/IncomeList";
import AddModal from "../components/AddModal";

function Dashboard() {
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("");

  const balance = totalIncome - totalExpense;

  return (
    <div>
      <Navbar />

      <div className="p-6 mt-5">
        <h2 className="text-2xl font-bold">
          Balance: ${balance}
        </h2>
      </div>

      <div>

        <div className="flex gap-4 justify-center mb-4">
          <button
            onClick={() => { setOpen(true); setType("expense"); }}
            className="bg-purple-500 text-white px-4 py-2 rounded cursor-pointer 
            animate__animated animate__pulse animate__infinite animate__slow hover:bg-purple-600"
          >
            Add Expense
          </button>

          <button
            onClick={() => { setOpen(true); setType("income"); }}
            className="bg-pink-500 text-white px-4 py-2 rounded cursor-pointer
            animate__animated animate__pulse animate__infinite animate__slow hover:bg-pink-600"
          >
            Add Income
          </button>
        </div>

        <AddModal open={open} setOpen={setOpen} type={type} />

      </div>

      <div className="p-6 grid md:grid-cols-2 gap-6">
        <ExpenseList setTotalExpense={setTotalExpense} />
        <IncomeList setTotalIncome={setTotalIncome} />
      </div>
    </div>
  );
}

export default Dashboard;