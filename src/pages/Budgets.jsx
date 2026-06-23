import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
} from "../api/budgetApi";

function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    category: "",
    limit: "",
    spent: "",
  });

  useEffect(() => {
    loadBudgets();
  }, []);

  const loadBudgets = async () => {
    try {
      const data = await getBudgets();

      const budgetList = Array.isArray(data)
        ? data
        : data.data || [];

      setBudgets(budgetList);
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
      category: "",
      limit: "",
      spent: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateBudget(
          editingId,
          formData
        );
      } else {
        await createBudget({
          id: Date.now(),
          ...formData,
        });
      }

      resetForm();
      loadBudgets();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (budget) => {
    setEditingId(budget.id);

    setFormData({
      category: budget.category,
      limit: budget.limit,
      spent: budget.spent,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete =
      window.confirm(
        "Delete Budget?"
      );

    if (!confirmDelete) return;

    try {
      await deleteBudget(id);
      loadBudgets();
    } catch (error) {
      console.log(error);
    }
  };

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
                Budget Planner
              </h2>

              <p className="text-slate-500 mt-1">
                Manage and track your spending limits
              </p>
            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
            >
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 p-3 rounded-xl outline-none transition-all"
              >
                <option value="">
                  Select Category
                </option>

                <option>
                  Food
                </option>

                <option>
                  Transport
                </option>

                <option>
                  Entertainment
                </option>

                <option>
                  Utilities
                </option>

                <option>
                  Other
                </option>
              </select>

              <input
                type="number"
                name="limit"
                placeholder="Budget Limit"
                value={formData.limit}
                onChange={handleChange}
                required
                className="border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 p-3 rounded-xl outline-none transition-all"
              />

              <input
                type="number"
                name="spent"
                placeholder="Amount Spent"
                value={formData.spent}
                onChange={handleChange}
                required
                className="border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 p-3 rounded-xl outline-none transition-all"
              />

              <button
                className="md:col-span-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium p-3 rounded-xl transition-all"
              >
                {editingId
                  ? "Update Budget"
                  : "Add Budget"}
              </button>
            </form>

            {/* Budget Cards */}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {budgets.map(
                (budget) => {
                  const percentage =
                    (Number(
                      budget.spent
                    ) /
                      Number(
                        budget.limit
                      )) *
                    100;

                  return (
                    <div
                      key={
                        budget.id
                      }
                      className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-xl text-slate-800">
                          {
                            budget.category
                          }
                        </h3>

                        <span
                          className={`text-sm font-semibold ${
                            percentage >
                            100
                              ? "text-red-500"
                              : percentage >
                                80
                              ? "text-yellow-500"
                              : "text-green-500"
                          }`}
                        >
                          {Math.round(
                            percentage
                          )}
                          %
                        </span>
                      </div>

                      <div className="flex justify-between mb-4">
                        <div>
                          <p className="text-sm text-slate-500">
                            Budget
                          </p>

                          <h4 className="font-bold text-lg">
                            ₹
                            {
                              budget.limit
                            }
                          </h4>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-slate-500">
                            Spent
                          </p>

                          <h4 className="font-bold text-lg">
                            ₹
                            {
                              budget.spent
                            }
                          </h4>
                        </div>
                      </div>

                      {/* Progress Bar */}

                      <div className="w-full bg-slate-100 rounded-full h-3 mb-4">
                        <div
                          className={`h-3 rounded-full ${
                            percentage >
                            100
                              ? "bg-red-500"
                              : percentage >
                                80
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          }`}
                          style={{
                            width: `${Math.min(
                              percentage,
                              100
                            )}%`,
                          }}
                        />
                      </div>

                      {percentage >
                        100 && (
                        <p className="text-red-500 text-sm mb-4">
                          ⚠ Budget
                          Exceeded
                        </p>
                      )}

                      <div className="flex gap-3">
                        <button
                          onClick={() =>
                            handleEdit(
                              budget
                            )
                          }
                          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl transition-all"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              budget.id
                            )
                          }
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition-all"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                }
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

export default Budgets;