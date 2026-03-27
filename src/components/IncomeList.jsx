import { useEffect, useState } from "react";
import {
  collection,
  doc,
  deleteDoc,
  query,
  where,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db, auth } from "../firebase";

function IncomeList({ setTotalIncome }) {
  const [incomeList, setIncomeList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ amount: "", source: "", category: "", date: "" });
  const [localTotal, setLocalTotal] = useState(0);


  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (!user) {
        setIncomeList([]);
        setTotalIncome(0);
        return;
      }

      const q = query(collection(db, "income"), where("uid", "==", user.uid));

      const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setIncomeList(data);
        calculateTotal(data);
      });

      return () => unsubscribeSnapshot();
    });

    return () => unsubscribeAuth();
  }, []);

  const calculateTotal = (data) => {
    const total = data.reduce((acc, curr) => acc + Number(curr.amount), 0);
    setLocalTotal(total);
    setTotalIncome(total);
  };

  const deleteIncome = async (id) => {
    await deleteDoc(doc(db, "income", id));
  };

  const startEdit = (inc) => {
    setEditingId(inc.id);
    setEditData({ amount: inc.amount, source: inc.source, category: inc.category || "", date: inc.date });
  };

  const saveEdit = async (id) => {
    const docRef = doc(db, "income", id);
    await updateDoc(docRef, editData);
    setEditingId(null);
  };

  return (
    <div className="bg-pink-200 shadow-xl p-4 rounded animate__animated animate__fadeInUpBig">
      <h2 className="text-xl font-bold mb-2">Your Income</h2>
      <p className="font-semibold mb-4">Total Income: ${localTotal}</p>

      {incomeList.length === 0 && <p className="text-gray-500">No income yet</p>}

      {incomeList.map((inc) => (
        <div key={inc.id} className="flex justify-between border-b py-2">
          <div className="flex flex-col">
            {editingId === inc.id ? (
              <>
                <input
                  className="border p-1 mb-1"
                  type="number"
                  value={editData.amount}
                  onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
                />
                <input
                  className="border p-1 mb-1"
                  value={editData.source}
                  onChange={(e) => setEditData({ ...editData, source: e.target.value })}
                />

                <select
                  className="border p-1 mb-1"
                  value={editData.category}
                  onChange={(e) =>
                    setEditData({ ...editData, category: e.target.value })
                  }
                >
                  <option value="">Select Category</option>
                  <option value="Salary">Salary</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Business">Business</option>
                  <option value="Gift">Gift</option>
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
                <p className="font-semibold">{inc.source}</p>
                <p className="text-sm text-gray-500">
                  {inc.category} | {inc.date}
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-green-500 font-bold">${inc.amount}</span>

            {editingId === inc.id ? (
              <button
                onClick={() => saveEdit(inc.id)}
                className="bg-green-500 text-white px-2 py-1 rounded cursor-pointer hover:bg-green-600"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => startEdit(inc)}
                className="bg-yellow-500 text-white px-2 py-1 rounded cursor-pointer hover:bg-yellow-600"
              >
                Edit
              </button>
            )}

            <button
              onClick={() => deleteIncome(inc.id)}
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

export default IncomeList;