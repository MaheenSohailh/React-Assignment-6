import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "../firebase";

function ExpenseForm({ onClose }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");

    const addExpense = async (e) => {
        e.preventDefault();

        if (!title || !amount || !category || !date) {
            alert("Please fill all fields");
            return;
        }

        await addDoc(collection(db, "expenses"), {
            title,
            amount,
            category,
            date,
            uid: auth.currentUser.uid,
        });

        alert("Expense Added ✅");

        setTitle("");
        setAmount("");
        setCategory("");
        setDate("");
        onClose();
    };

    return (
        <form onSubmit={addExpense} className="p-4">
            <h2 className="font-bold mb-3">Add Expense</h2>

            <input type="text" placeholder="Title" value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border p-2 w-full mb-2" />

            <input type="number" placeholder="Amount" value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="border p-2 w-full mb-2" />

            <select value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border p-2 w-full mb-2">
                <option value="">Select Category</option>
                <option>Food</option>
                <option>Transport</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Entertainment</option>
                <option>Health</option>
                <option>Other</option>
            </select>

            <input type="date" value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border p-2 w-full mb-2" />

            <button className="bg-purple-500 text-white w-full py-2 rounded cursor-pointer hover:bg-purple-600">
                Add Expense
            </button>
        </form>
    );
}

export default ExpenseForm;