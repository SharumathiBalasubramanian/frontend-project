import { Link } from "react-router";
import {
  FaWallet,
  FaChartPie,
  FaRobot,
  FaArrowRight,
} from "react-icons/fa";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-indigo-600">
            BudgetAI
          </h1>

          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-4 py-2 text-slate-700 hover:text-indigo-600"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Sign Up
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>

            <h1 className="text-5xl font-bold text-slate-900 leading-tight">
              Smart Budget Tracking
              <br />
              With
              <span className="text-indigo-600">
                {" "}AI Insights
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-600">
              Monitor your spending,
              control your budget,
              and get intelligent
              financial recommendations
              based on your daily
              transactions.
            </p>

            <div className="mt-8 flex gap-4">

              <Link
                to="/signup"
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
              >
                Get Started
                <FaArrowRight />
              </Link>

              <Link
                to="/login"
                className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-xl"
              >
                Login
              </Link>

            </div>

          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200"
              alt="finance"
              className="rounded-3xl shadow-xl"
            />
          </div>

        </div>

      </section>

      {/* Features */}

      <section className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-4xl font-bold text-center mb-14">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-md p-8">

            <FaWallet
              size={40}
              className="text-indigo-600 mb-4"
            />

            <h3 className="font-bold text-xl">
              Expense Tracking
            </h3>

            <p className="text-slate-600 mt-3">
              Record income and expenses
              by category and date.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">

            <FaChartPie
              size={40}
              className="text-green-600 mb-4"
            />

            <h3 className="font-bold text-xl">
              Interactive Charts
            </h3>

            <p className="text-slate-600 mt-3">
              Visualize spending trends
              using pie and line charts.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">

            <FaRobot
              size={40}
              className="text-purple-600 mb-4"
            />

            <h3 className="font-bold text-xl">
              AI Spending Insights
            </h3>

            <p className="text-slate-600 mt-3">
              Get alerts, saving tips,
              and overspending warnings.
            </p>

          </div>

        </div>

      </section>

      {/* Benefits */}

      <section className="bg-white py-20 mt-16">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose BudgetAI?
          </h2>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-slate-50 p-8 rounded-2xl">

              <h3 className="font-bold text-xl mb-3">
                Monthly Budget Planner
              </h3>

              <p className="text-slate-600">
                Set category budgets and
                track progress with
                real-time updates.
              </p>

            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">

              <h3 className="font-bold text-xl mb-3">
                Real-Time Alerts
              </h3>

              <p className="text-slate-600">
                Get notified when spending
                approaches or exceeds limits.
              </p>

            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">

              <h3 className="font-bold text-xl mb-3">
                Secure Authentication
              </h3>

              <p className="text-slate-600">
                Your financial data remains
                private and protected.
              </p>

            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">

              <h3 className="font-bold text-xl mb-3">
                Export Transactions
              </h3>

              <p className="text-slate-600">
                Download transaction history
                for reporting and analysis.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-20">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold">
            Start Managing Your Money Today
          </h2>

          <p className="mt-4 text-slate-600">
            Take control of your finances
            with AI-powered insights.
          </p>

          <Link
            to="/signup"
            className="inline-block mt-8 bg-indigo-600 text-white px-8 py-3 rounded-xl"
          >
            Create Free Account
          </Link>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-slate-900 text-white py-8">

        <div className="max-w-7xl mx-auto text-center">

          <h3 className="text-xl font-bold">
            BudgetAI
          </h3>

          <p className="text-slate-400 mt-2">
            Smart Budget Tracking &
            AI Spending Insights
          </p>

          <p className="mt-6 text-slate-500">
            © 2026 BudgetAI
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;