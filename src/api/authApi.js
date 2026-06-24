import axios from "axios";

const USER_API =
  "https://api-mockforge.onrender.com/api/databases/6a3c1d3a97d27af3f3c1dda6/resources/user";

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