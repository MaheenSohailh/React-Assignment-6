import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "../firebase";

function IncomeForm({ onClose }) {
    const [amount, setAmount] = useState("");
    const [source, setSource] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");

    const addIncome = async (e) => {
        e.preventDefault();

        if (!amount || !source || !category || !date) {
            alert("Please fill all fields");
            return;
        }

        await addDoc(collection(db, "income"), {
            amount,
            source,
            category,
            date,
            uid: auth.currentUser.uid,
        });

        alert("Income Added ✅");

        setAmount("");
        setSource("");
        setCategory("");
        setDate("");
        onClose();
    };

    return (
        <form onSubmit={addIncome} className="p-4">
            <h2 className="font-bold mb-3">Add Income</h2>

            <input type="number" placeholder="Amount" value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="border p-2 w-full mb-2" />

            <input type="text" placeholder="Source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="border p-2 w-full mb-2" />

            <select value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border p-2 w-full mb-2">
                <option value="">Select Category</option>
                <option>Salary</option>
                <option>Freelance</option>
                <option>Business</option>
                <option>Gift</option>
                <option>Other</option>
            </select>

            <input type="date" value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border p-2 w-full mb-2" />

            <button className="bg-pink-500 text-white w-full py-2 rounded cursor-pointer hover:bg-pink-600">
                Add Income
            </button>
        </form>
    );
}

export default IncomeForm;