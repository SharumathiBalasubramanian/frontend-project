import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function PieChartComponent({
  transactions,
}) {
  const expenses =
    transactions.filter(
      (t) =>
        t.type ===
        "Expense"
    );

  const categoryMap = {};

  expenses.forEach(
    (item) => {
      categoryMap[
        item.category
      ] =
        (categoryMap[
          item.category
        ] || 0) +
        Number(
          item.amount
        );
    }
  );

  const data =
    Object.entries(
      categoryMap
    ).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

  const COLORS = [
    "#6366F1",
    "#22C55E",
    "#EF4444",
    "#F59E0B",
    "#06B6D4",
    "#8B5CF6",
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h3 className="text-xl font-bold mb-4">
        Expense Categories
      </h3>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            label
          >
            {data.map(
              (
                entry,
                index
              ) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index %
                        COLORS.length
                    ]
                  }
                />
              )
            )}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}

export default PieChartComponent;