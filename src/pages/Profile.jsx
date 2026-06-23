import { useState } from "react";
import { useNavigate } from "react-router";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Profile() {
  const navigate = useNavigate();

  const currentUser =
    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    ) || {};

  const [user, setUser] =
    useState({
      firstName:
        currentUser.firstName || "",
      lastName:
        currentUser.lastName || "",
      email:
        currentUser.email || "",
      photo:
        currentUser.photo || "",
    });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]:
        e.target.value,
    });
  };

  const handlePhoto = (e) => {
    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend =
      () => {
        setUser({
          ...user,
          photo:
            reader.result,
        });
      };

    reader.readAsDataURL(
      file
    );
  };

  const handleSave = () => {
    const updatedUser = {
      ...currentUser,
      ...user,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(
        updatedUser
      )
    );

    const users =
      JSON.parse(
        localStorage.getItem(
          "users"
        )
      ) || [];

    const updatedUsers =
      users.map((item) =>
        item.email ===
        currentUser.email
          ? updatedUser
          : item
      );

    localStorage.setItem(
      "users",
      JSON.stringify(
        updatedUsers
      )
    );

    alert(
      "Profile Updated Successfully"
    );
  };

  const handleLogout = () => {
    localStorage.removeItem(
      "currentUser"
    );

    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-6">

          <div className="grid lg:grid-cols-3 gap-6">

            {/* Profile Card */}

            <div className="bg-white rounded-xl shadow p-6">

              <div className="flex flex-col items-center">

                {user.photo ? (
                  <img
                    src={
                      user.photo
                    }
                    alt="profile"
                    className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-indigo-600 text-white flex items-center justify-center text-4xl font-bold">
                    {user.firstName?.charAt(
                      0
                    )}
                  </div>
                )}

                <h2 className="mt-4 text-xl font-bold">
                  {
                    user.firstName
                  }{" "}
                  {
                    user.lastName
                  }
                </h2>

                <p className="text-slate-500">
                  {user.email}
                </p>

                <label className="mt-4 cursor-pointer bg-indigo-600 text-white px-4 py-2 rounded-lg">

                  Change Photo

                  <input
                    type="file"
                    accept="image/*"
                    onChange={
                      handlePhoto
                    }
                    hidden
                  />

                </label>

              </div>

            </div>

            {/* Account Info */}

            <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">

              <h2 className="text-2xl font-bold mb-6">
                Account Information
              </h2>

              <div className="grid md:grid-cols-2 gap-4">

                <div>

                  <label className="block mb-2 font-medium">
                    First Name
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={
                      user.firstName
                    }
                    onChange={
                      handleChange
                    }
                    className="w-full border p-3 rounded-lg"
                  />

                </div>

                <div>

                  <label className="block mb-2 font-medium">
                    Last Name
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={
                      user.lastName
                    }
                    onChange={
                      handleChange
                    }
                    className="w-full border p-3 rounded-lg"
                  />

                </div>

                <div className="md:col-span-2">

                  <label className="block mb-2 font-medium">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={
                      user.email
                    }
                    onChange={
                      handleChange
                    }
                    className="w-full border p-3 rounded-lg"
                  />

                </div>

              </div>

              <button
                onClick={
                  handleSave
                }
                className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
              >
                Save Changes
              </button>

            </div>

          </div>

          {/* Danger Zone */}

          <div className="bg-white rounded-xl shadow p-6 mt-6">

            <h2 className="text-xl font-bold text-red-600 mb-4">
              Danger Zone
            </h2>

            <p className="text-slate-600 mb-4">
              Logout from your account.
            </p>

            <button
              onClick={
                handleLogout
              }
              className="bg-red-500 text-white px-6 py-3 rounded-lg"
            >
              Logout
            </button>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Profile;