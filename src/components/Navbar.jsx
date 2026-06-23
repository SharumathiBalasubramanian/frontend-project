import { useState } from "react";
import { Link } from "react-router";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/login";
  };

  return (
    <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
      <div>
       

        <p className="text-slate-500">
          Welcome back
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <h4 className="font-semibold">
            {user?.firstName}
          </h4>

         
        </div>

        <div className="relative">
          <button
            onClick={() =>
              setShowMenu(!showMenu)
            }
            className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold cursor-pointer"
          >
            {user?.firstName?.charAt(0)}
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50">
              <div className="px-4 py-3 border-b">
                <p className="font-medium">
                  {user?.firstName}
                </p>

              </div>

              <Link
                to="/profile"
                className="block px-4 py-3 hover:bg-slate-100"
                onClick={() =>
                  setShowMenu(false)
                }
              >
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-red-600 hover:bg-slate-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;