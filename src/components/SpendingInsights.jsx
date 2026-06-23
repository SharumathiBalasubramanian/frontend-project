function SpendingInsights({
  insights,
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h3 className="text-xl font-bold mb-4">
        AI Spending Insights
      </h3>

      {insights.length ===
      0 ? (
        <p>
          No insights available.
        </p>
      ) : (
        insights.map(
          (
            insight,
            index
          ) => (
            <div
              key={index}
              className="mb-3 p-3 bg-slate-100 rounded-lg"
            >
              {insight}
            </div>
          )
        )
      )}

    </div>
  );
}

export default SpendingInsights;