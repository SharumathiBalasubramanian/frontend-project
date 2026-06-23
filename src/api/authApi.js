import axios from "axios";

const USER_API =
  "https://api-mockforge.onrender.com/api/databases/6a3622d69fce5eda40882661/resources/users";

export const getUsers =
  async () => {
    const res =
      await axios.get(
        USER_API
      );

    return res.data;
  };

export const createUser =
  async (user) => {
    const res =
      await axios.post(
        USER_API,
        user
      );

    return res.data;
  };