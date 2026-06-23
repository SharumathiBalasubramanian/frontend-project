import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function LineChartComponent({
  transactions,
}) {
  const monthlyData = {};

  transactions.forEach(
    (item) => {
      const month =
        new Date(
          item.date
        ).toLocaleString(
          "default",
          {
            month:
              "short",
          }
        );

      monthlyData[
        month
      ] =
        (monthlyData[
          month
        ] || 0) +
        Number(
          item.amount
        );
    }
  );

  const data =
    Object.entries(
      monthlyData
    ).map(
      ([month, amount]) => ({
        month,
        amount,
      })
    );

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h3 className="text-xl font-bold mb-4">
        Monthly Trends
      </h3>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <LineChart
          data={data}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="month"
          />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="amount"
            stroke="#6366F1"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default LineChartComponent;