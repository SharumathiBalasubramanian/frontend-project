import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import SummaryCards from "../components/SummaryCards";
import PieChartComponent from "../components/PieChartComponent";
import LineChartComponent from "../components/LineChartComponent";
import BudgetProgress from "../components/BudgetProgress";
import SpendingInsights from "../components/SpendingInsights";
import IncomeExpenseChart from "../components/IncomeExpenseChart";

import { getTransactions } from "../api/transactionApi";
import { getBudgets } from "../api/budgetApi";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const transactionData =
        await getTransactions();

      const budgetData =
        await getBudgets();

      const transactionsArray =
        Array.isArray(transactionData)
          ? transactionData
          : transactionData.data || [];

      const budgetsArray =
        Array.isArray(budgetData)
          ? budgetData
          : budgetData.data || [];

      setTransactions(
        transactionsArray
      );

      setBudgets(budgetsArray);

    
    } catch (err) {
      console.log(err);

      setError(
        "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  const totalIncome =
    transactions
      .filter(
        (item) =>
          item.type === "Income"
      )
      .reduce(
        (sum, item) =>
          sum +
          Number(item.amount),
        0
      );

  const totalExpense =
    transactions
      .filter(
        (item) =>
          item.type === "Expense"
      )
      .reduce(
        (sum, item) =>
          sum +
          Number(item.amount),
        0
      );

  const balance =
    totalIncome - totalExpense;

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-50">
        <h2 className="text-2xl font-bold">
          Loading Dashboard...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-50">
        <h2 className="text-red-500 text-xl">
          {error}
        </h2>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <div className="flex-1 overflow-hidden">

        <Navbar />

        <main className="p-8 space-y-6">

          {/* Summary Cards */}

          <SummaryCards
            income={totalIncome}
            expense={totalExpense}
            balance={balance}
          />

          {/* Income vs Expense + Pie */}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            <div className="xl:col-span-2">
              <IncomeExpenseChart
                income={totalIncome}
                expense={totalExpense}
              />
            </div>

            <PieChartComponent
              transactions={
                transactions
              }
            />

          </div>

          {/* Monthly Trend */}

          <LineChartComponent
            transactions={
              transactions
            }
          />

          {/* Budget + AI */}

          <div className="w-full bg-white p-4 rounded-xl shadow-md">

            <BudgetProgress
              budgets={budgets}
            />

          </div>

          {/* Recent Transactions */}

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">

            <h3 className="text-xl font-semibold mb-4">
              Recent Transactions
            </h3>

            {transactions.length ===
            0 ? (
              <p className="text-slate-500">
                No transactions found
              </p>
            ) : (
              transactions
                .slice(-5)
                .reverse()
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0"
                  >
                    <div>
                      <h4 className="font-medium">
                        {
                          item.category
                        }
                      </h4>

                      <p className="text-sm text-slate-500">
                        {item.date}
                      </p>
                    </div>

                    <div
                      className={`font-bold ${
                        item.type ===
                        "Income"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {item.type ===
                      "Income"
                        ? "+"
                        : "-"}
                      ₹{item.amount}
                    </div>
                  </div>
                ))
            )}

          </div>

        </main>

      </div>

    </div>
  );
}

export default Dashboard; 