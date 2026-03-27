import { useEffect, useState } from "react";
import { collection, doc, deleteDoc, query, where, onSnapshot, getDocs, updateDoc, } from "firebase/firestore";
import { db, auth } from "../firebase";

function ExpenseList({ setTotalExpense }) {
  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", amount: "", category: "", date: "" });
  const [localTotal, setLocalTotal] = useState(0);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        setExpenses([]);
        return;
      }

      const q = query(collection(db, "expenses"), where("uid", "==", user.uid));

      // Realtime listener
      const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setExpenses(data);

        calculateTotal(data);

      });

      return () => unsubscribeSnapshot();
    });

    return () => unsubscribe();
  }, []);



  const calculateTotal = (data) => {
    const total = data.reduce((acc, curr) => acc + Number(curr.amount), 0);
    setLocalTotal(total);
    setTotalExpense(total);
  };


  const deleteExpense = async (id) => {
    await deleteDoc(doc(db, "expenses", id));
  };


  const startEdit = (exp) => {
    setEditingId(exp.id);
    setEditData({
      title: exp.title,
      amount: exp.amount,
      category: exp.category,
      date: exp.date,
    });
  };

  const saveEdit = async (id) => {
    const docRef = doc(db, "expenses", id);
    await updateDoc(docRef, editData);
    const updated = expenses.map((exp) =>
      exp.id === id ? { ...exp, ...editData } : exp
    );
    setExpenses(updated);
    calculateTotal(updated);
    setEditingId(null);
  };

  return (
    <div className="bg-purple-200 shadow-xl p-4 rounded animate__animated animate__fadeInDownBig">
      <h2 className="text-xl font-bold mb-2">Your Expenses</h2>
      <p className="font-semibold mb-4">Total Expense:  ${localTotal}</p>

      {expenses.length === 0 && <p className="text-gray-500">No expenses yet</p>}

      {expenses.map((exp) => (
        <div key={exp.id} className="flex justify-between border-b py-2">
          <div className="flex flex-col">
            {editingId === exp.id ? (
              <>
                <input
                  className="border p-1 mb-1"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                />
                <input
                  className="border p-1 mb-1"
                  type="number"
                  value={editData.amount}
                  onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
                />
                <select
                  className="border p-1 mb-1"
                  value={editData.category}
                  onChange={(e) =>
                    setEditData({ ...editData, category: e.target.value })
                  }
                >
                  <option value="">Select Category</option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Bills">Bills</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Health">Health</option>
                  <option value="Other">Other</option>
                </select>

                <input
                  className="border p-1 mb-1"
                  type="date"
                  value={editData.date}
                  onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                />
              </>
            ) : (
              <>
                <p className="font-semibold">{exp.title}</p>
                <p className="text-sm text-gray-500">
                  {exp.category} | {exp.date}
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-red-500 font-bold">${exp.amount}</span>

            {editingId === exp.id ? (
              <button
                onClick={() => saveEdit(exp.id)}
                className="bg-green-500 text-white px-2 py-1 rounded cursor-pointer hover:bg-green-600"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => startEdit(exp)}
                className="bg-yellow-500 text-white px-2 py-1 rounded cursor-pointer hover:bg-yellow-600"
              >
                Edit
              </button>
            )}

            <button
              onClick={() => deleteExpense(exp.id)}
              className="text-white bg-red-500 px-3 py-1 rounded cursor-pointer hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;