import axios from "axios";

const API =
  "https://api-mockforge.onrender.com/api/databases/6a36251b9fce5eda40882759/resources/budget";

export const getBudgets =
  async () => {
    const res =
      await axios.get(API);

    return res.data;
  };

export const createBudget =
  async (data) => {
    const res =
      await axios.post(
        API,
        data
      );

    return res.data;
  };

export const updateBudget =
  async (
    id,
    data
  ) => {
    const res =
      await axios.put(
        `${API}/${id}`,
        data
      );

    return res.data;
  };

export const deleteBudget =
  async (id) => {
    return axios.delete(
      `${API}/${id}`
    );
  };