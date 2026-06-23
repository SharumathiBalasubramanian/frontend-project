import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../api/transactionApi";


function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [filterType, setFilterType] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const [formData, setFormData] = useState({
    amount: "",
    type: "Expense",
    category: "",
    date: "",
    note: "",
  });

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const data = await getTransactions();

      const transactionList = Array.isArray(data)
        ? data
        : data.data || [];

      setTransactions(transactionList);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      type: "Expense",
      category: "",
      date: "",
      note: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateTransaction(
          editingId,
          formData
        );
      } else {
        await createTransaction({
          id: Date.now(),
          ...formData,
        });
      }

      resetForm();
      loadTransactions();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (transaction) => {
    setEditingId(transaction.id);

    setFormData({
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: transaction.date,
      note: transaction.note,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this transaction?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTransaction(id);
      loadTransactions();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredTransactions = transactions
    .filter((item) => {
      const typeMatch =
        filterType === ""
          ? true
          : item.type === filterType;

      const categoryMatch =
        filterCategory === ""
          ? true
          : item.category === filterCategory;

      return typeMatch && categoryMatch;
    })
    .sort((a, b) => {
      if (sortBy === "recent") {
        return (
          new Date(b.date) -
          new Date(a.date)
        );
      }

      if (sortBy === "old") {
        return (
          new Date(a.date) -
          new Date(b.date)
        );
      }

      if (sortBy === "category") {
        return a.category.localeCompare(
          b.category
        );
      }

      return 0;
    });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <main className="p-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">

            {/* Header */}

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800">
                Transactions
              </h2>

              <p className="text-slate-500 mt-1">
                Manage your income and expenses
              </p>
            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
            >
              <input
                type="number"
                name="amount"
                placeholder="Amount"
                value={formData.amount}
                onChange={handleChange}
                required
                className="border border-slate-200 p-3 rounded-xl focus:border-indigo-500 outline-none"
              />

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="border border-slate-200 p-3 rounded-xl"
              >
                <option>Income</option>
                <option>Expense</option>
              </select>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="border border-slate-200 p-3 rounded-xl"
              >
                <option value="">
                  Select Category
                </option>

                
                <option>Food</option>
                <option>Transport</option>
                <option>Entertainment</option>
                <option>Grocery</option>
                <option>Travel</option>
                <option>Salary</option>
                <option>Other</option>
              </select>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="border border-slate-200 p-3 rounded-xl"
              />

              <input
                type="text"
                name="note"
                placeholder="Note"
                value={formData.note}
                onChange={handleChange}
                className="border border-slate-200 p-3 rounded-xl"
              />

              <button
                type="submit"
                className="md:col-span-5 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition"
              >
                {editingId
                  ? "Update Transaction"
                  : "Add Transaction"}
              </button>
            </form>

            {/* Filters */}

            <div className="flex flex-wrap gap-4 mb-8">
              

              <select
                value={filterCategory}
                onChange={(e) =>
                  setFilterCategory(
                    e.target.value
                  )
                }
                className="border border-slate-200 px-4 py-2 rounded-xl"
              >
                <option value="">
                  All Categories
                </option>

                
                <option>Food</option>
                <option>Transport</option>
                <option>Entertainment</option>
                <option>Grocery</option>
                <option>Travel</option>
                <option>Salary</option>
                <option>Other</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value
                  )
                }
                className="border border-slate-200 px-4 py-2 rounded-xl"
              >
                <option value="recent">
                  Recent Date
                </option>

                <option value="old">
                  Old Date
                </option>

                <option value="category">
                  Category A-Z
                </option>
              </select>

              
            </div>

            {/* Table */}

            <div className="overflow-x-auto rounded-2xl border border-slate-100">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="p-4 text-center">
                      Amount
                    </th>

                    <th className="p-4 text-center">
                      Type
                    </th>

                    <th className="p-4 text-center">
                      Category
                    </th>

                    <th className="p-4 text-center">
                      Date
                    </th>

                    <th className="p-4 text-center">
                      Note
                    </th>

                    <th className="p-4 text-center">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="text-center p-8 text-slate-500"
                      >
                        No Transactions Found
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map(
                      (item) => (
                        <tr
                          key={item.id}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >
                          <td className="p-4 text-center font-semibold">
                            ₹{item.amount}
                          </td>

                          <td className="p-4 text-center">
                            <span
                              className={`px-3 py-1 rounded-full text-sm ${
                                item.type ===
                                "Income"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {item.type}
                            </span>
                          </td>

                          <td className="p-4 text-center">
                            {item.category}
                          </td>

                          <td className="p-4 text-center">
                            {item.date}
                          </td>

                          <td className="p-4 text-center">
                            {item.note || "-"}
                          </td>

                          <td className="p-4">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() =>
                                  handleEdit(
                                    item
                                  )
                                }
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl"
                              >
                                Edit
                              </button>

                              <button
                                onClick={() =>
                                  handleDelete(
                                    item.id
                                  )
                                }
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    )
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

export default Transactions;