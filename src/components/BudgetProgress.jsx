function BudgetProgress({
  budgets,
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h3 className="text-xl font-bold mb-4">
        Budget Progress
      </h3>

      {budgets.map(
        (budget) => {
          const percent =
            (
              budget.spent /
              budget.limit
            ) *
            100;

          return (
            <div
              key={
                budget.category
              }
              className="mb-4"
            >
              <div className="flex justify-between mb-1">

                <span>
                  {
                    budget.category
                  }
                </span>

                <span>
                  ₹
                  {
                    budget.spent
                  }
                  /
                  ₹
                  {
                    budget.limit
                  }
                </span>

              </div>

              <div className="w-full bg-slate-200 h-3 rounded">

                <div
                  className={`h-3 rounded ${
                    percent > 100
                      ? "bg-red-500"
                      : percent > 80
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                  style={{
                    width: `${Math.min(
                      percent,
                      100
                    )}%`,
                  }}
                />

              </div>

            </div>
          );
        }
      )}

    </div>
  );
}

export default BudgetProgress;