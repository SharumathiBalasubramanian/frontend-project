import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

function IncomeExpenseChart({ transactions }) {
  // Step 1: group by month
  const grouped = {};

  transactions?.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
    });

    if (!grouped[month]) {
      grouped[month] = { Income: 0, Expense: 0 };
    }

    if (t.type === "Income") {
      grouped[month].Income += t.amount;
    } else {
      grouped[month].Expense += t.amount;
    }
  });

  // Step 2: convert to array
  const data = Object.keys(grouped).map((month) => ({
    name: month,
    Income: grouped[month].Income,
    Expense: grouped[month].Expense,
  }));

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-4">
        Monthly Income vs Expense
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar dataKey="Income" fill="#22c55e" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Expense" fill="#ef4444" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default IncomeExpenseChart;