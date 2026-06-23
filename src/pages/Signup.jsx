import { useState } from "react";
import { Link, useNavigate } from "react-router";

import {
  getUsers,
  createUser,
} from "../api/authApi";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

  const [errors, setErrors] =
    useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName =
        "First name is required";

    if (!formData.lastName.trim())
      newErrors.lastName =
        "Last name is required";

    if (!formData.email.trim())
      newErrors.email =
        "Email is required";

    if (
      !/\S+@\S+\.\S+/.test(
        formData.email
      )
    )
      newErrors.email =
        "Invalid email";

    if (
      formData.password.length < 6
    )
      newErrors.password =
        "Password must be at least 6 characters";

    if (
      formData.password !==
      formData.confirmPassword
    )
      newErrors.confirmPassword =
        "Passwords do not match";

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      if (!validateForm())
        return;

      try {
        const apiUsers =
          await getUsers();

        const localUsers =
          JSON.parse(
            localStorage.getItem(
              "users"
            )
          ) || [];

        const exists =
          apiUsers.find(
            (user) =>
              user.email ===
              formData.email
          ) ||
          localUsers.find(
            (user) =>
              user.email ===
              formData.email
          );

        if (exists) {
          alert(
            "User already registered"
          );

          navigate(
            "/login"
          );

          return;
        }

        const userData = {
          id: Date.now(),
          firstName:
            formData.firstName,
          lastName:
            formData.lastName,
          email:
            formData.email,
          password:
            formData.password,
        };

        await createUser(
          userData
        );

        localUsers.push(
          userData
        );

        localStorage.setItem(
          "users",
          JSON.stringify(
            localUsers
          )
        );

        alert(
          "Registration Successful"
        );

        navigate(
          "/login"
        );
      } catch (error) {
        console.log(error);
      }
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
          Create Account
        </h2>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={
            formData.firstName
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded mb-2"
        />

        <p className="text-red-500 text-sm mb-2">
          {errors.firstName}
        </p>

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={
            formData.lastName
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded mb-2"
        />

        <p className="text-red-500 text-sm mb-2">
          {errors.lastName}
        </p>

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
          className="w-full border p-3 rounded mb-2"
        />

        <p className="text-red-500 text-sm mb-2">
          {errors.email}
        </p>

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
          className="w-full border p-3 rounded mb-2"
        />

        <p className="text-red-500 text-sm mb-2">
          {errors.password}
        </p>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={
            formData.confirmPassword
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded mb-2"
        />

        <p className="text-red-500 text-sm mb-4">
          {errors.confirmPassword}
        </p>

        <button
          className="w-full bg-indigo-600 text-white py-3 rounded-lg"
        >
          Register
        </button>

        <p className="text-center mt-4">
          Already have account?

          <Link
            to="/login"
            className="text-indigo-600 ml-2"
          >
            Login
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Signup;