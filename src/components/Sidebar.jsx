import { Link, useLocation } from "react-router";
import {
  FaHome,
  FaMoneyBillWave,
  FaWallet,
  FaUser,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Transactions",
      path: "/transactions",
      icon: <FaMoneyBillWave />,
    },
    {
      name: "Budgets",
      path: "/budgets",
      icon: <FaWallet />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUser />,
    },
  ];

  return (
   <aside className="w-80 min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white">

  <div className="px-6 py-6">
    <h1 className="text-4xl font-bold text-indigo-500">
      BudgetAI
    </h1>
  </div>

  <nav className="px-6 py-4">
    {/* menu items */}
  

        <div className="space-y-3">

          {menus.map((menu) => (
            <Link
              key={menu.path}
              to={menu.path}
              className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-lg font-medium transition-all duration-300 ${
                location.pathname === menu.path
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="text-xl">
                {menu.icon}
              </span>

              <span>{menu.name}</span>
            </Link>
          ))}

        </div>

      </nav>
    </aside>
  );
}

export default Sidebar;