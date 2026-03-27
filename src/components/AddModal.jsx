import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import IncomeForm from "./IncomeForm";

function AddModal({ open, setOpen, type }) {
    return (
        <>
            {open && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-1">
                    <div className="bg-white rounded shadow-lg w-96 relative">

                        <button
                            onClick={() => setOpen(false)}
                            className="absolute top-2 right-2 text-gray-500 cursor-pointer"
                        >
                            X
                        </button>

                        {type === "expense" ? (
                            <ExpenseForm onClose={() => setOpen(false)} />
                        ) : (
                            <IncomeForm onClose={() => setOpen(false)} />
                        )}

                    </div>
                </div>
            )}
        </>
    );
}

export default AddModal;