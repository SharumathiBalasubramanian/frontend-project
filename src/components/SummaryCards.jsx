function SummaryCards({
  income,
  expense,
}) {
  const balance =
    income - expense;

  const cards = [
    {
      title:
        "Total Income",
      value: income,
      color:
        "bg-green-500",
    },
    {
      title:
        "Total Expense",
      value: expense,
      color:
        "bg-red-500",
    },
    {
      title:
        "Balance",
      value: balance,
      color:
        "bg-indigo-500",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">

      {cards.map(
        (card) => (
          <div
            key={card.title}
            className={`${card.color} text-white p-6 rounded-xl`}
          >
            <h3 className="text-lg">
              {card.title}
            </h3>

            <h2 className="text-3xl font-bold mt-2">
              ₹
              {card.value}
            </h2>
          </div>
        )
      )}

    </div>
  );
}

export default SummaryCards;