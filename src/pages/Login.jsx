import { useState } from "react";
import { Link, useNavigate } from "react-router";

function Login() {
  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [error, setError] =
    useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users =
      JSON.parse(
        localStorage.getItem(
          "users"
        )
      ) || [];

    const user =
      users.find(
        (u) =>
          u.email ===
            formData.email &&
          u.password ===
            formData.password
      );

    if (!user) {
      setError(
        "User not found. Please register."
      );

      setTimeout(() => {
        navigate(
          "/signup"
        );
      }, 1500);

      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    navigate(
      "/dashboard"
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

      <form
        onSubmit={
          handleSubmit
        }
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >

        <h2 className="text-3xl font-bold mb-6 text-center">
          Login
        </h2>

        {error && (
          <p className="text-red-500 mb-4">
            {error}
          </p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={
            formData.email
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={
            formData.password
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded mb-6"
        />

        <button
          className="w-full bg-green-600 text-white py-3 rounded-lg"
        >
          Login
        </button>

        <p className="text-center mt-4">
          Don't have an account?

          <Link
            to="/signup"
            className="text-indigo-600 ml-2"
          >
            Register
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Login;